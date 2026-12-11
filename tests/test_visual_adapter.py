#!/usr/bin/env python3
"""
tests/test_visual_adapter.py — Tests for Visual Question Adapter & Reference Picture Rounds (Phase C)
====================================================================================================
"""

import unittest
import subprocess
import tempfile
from pathlib import Path

PROJECT_ROOT = Path(__file__).resolve().parent.parent
JSC_BIN = Path('/System/Library/Frameworks/JavaScriptCore.framework/Versions/Current/Helpers/jsc')

MOCK_JS = """
var window = this;
var document = { createElement: function(){ return {}; }, getElementById: function(){ return null; }, addEventListener: function(){} };
var localStorage = { getItem: function(){ return null; }, setItem: function(){}, removeItem: function(){} };
var console = { log: function(){}, warn: function(){}, error: function(){} };
window.localStorage = localStorage;
"""


def run_jsc(source_files, test_script):
    f1 = tempfile.NamedTemporaryFile(suffix='_mock.js', mode='w', delete=False)
    f1.write(MOCK_JS)
    f1.close()

    f2 = tempfile.NamedTemporaryFile(suffix='_test.js', mode='w', delete=False)
    f2.write(test_script)
    f2.close()

    cmd = [str(JSC_BIN), f1.name] + [str(f) for f in source_files] + [f2.name]
    res = subprocess.run(cmd, capture_output=True, text=True)

    Path(f1.name).unlink(missing_ok=True)
    Path(f2.name).unlink(missing_ok=True)
    return res


class TestVisualAdapter(unittest.TestCase):

    def setUp(self):
        self.adapter_file = PROJECT_ROOT / 'shared' / 'js' / 'visual-adapter.js'
        self.grader_file = PROJECT_ROOT / 'shared' / 'js' / 'grader.js'
        self.llm_file = PROJECT_ROOT / 'shared' / 'js' / 'llm-providers.js'
        self.conv_file = PROJECT_ROOT / 'shared' / 'js' / 'conversation.js'
        self.gk_data = PROJECT_ROOT / 'general_knowledge' / 'data.js'
        self.sci_l2 = PROJECT_ROOT / 'science' / 'data' / 'chapter_l2_animals.js'

    def test_rejects_external_visual_urls(self):
        """External http/https/protocol-relative visual URLs must always be rejected."""
        test_script = """
        if (typeof VisualAdapter === 'undefined') throw new Error('VisualAdapter not defined');

        var bad1 = VisualAdapter.normalizeVisual({ id: 'q1', image: 'https://example.com/pic.png', body: 'Look' });
        if (bad1 !== null) throw new Error('Accepted https URL!');

        var bad2 = VisualAdapter.normalizeVisual({ id: 'q2', visual: { id: 'v2', kind: 'image', ref: '//evil.com/a.png', alt: 'x', description: 'y' } });
        if (bad2 !== null) throw new Error('Accepted protocol-relative URL!');

        var bad3 = VisualAdapter.normalizeVisual({ id: 'q3', visual: { id: 'v3', kind: 'image', ref: 'javascript:alert(1)', alt: 'x', description: 'y' } });
        if (bad3 !== null) throw new Error('Accepted javascript: URI!');

        print('EXTERNAL_URL_REJECTED_OK');
        """
        res = run_jsc([self.adapter_file], test_script)
        self.assertIn("EXTERNAL_URL_REJECTED_OK", res.stdout, f"Failed:\n{res.stdout}\n{res.stderr}")

    def test_gk_picture_rounds_reference_end_to_end(self):
        """Reference implementation: all 12 GK pictureQuizzes adapt end-to-end into Conversation items with visuals."""
        test_script = """
        if (typeof VisualAdapter === 'undefined') throw new Error('VisualAdapter not defined');
        if (typeof GK_DATA === 'undefined') throw new Error('GK_DATA not loaded');
        if (typeof ConversationEngine === 'undefined') throw new Error('ConversationEngine not loaded');

        var months = ['june', 'jul', 'aug'];
        var totalAdapted = 0;
        for (var i = 0; i < months.length; i++) {
            var items = VisualAdapter.adaptGKPictureRounds(GK_DATA, months[i]);
            if (items.length !== 4) throw new Error('Expected 4 GK picture items for ' + months[i] + ', got ' + items.length);
            for (var j = 0; j < items.length; j++) {
                var it = items[j];
                if (!it.id || !it.prompt || !it.expected || !it.explanation) {
                    throw new Error('Missing core item fields: ' + JSON.stringify(it));
                }
                if (!it.visual || !it.visual.id || !it.visual.kind || !it.visual.ref || !it.visual.alt || !it.visual.description) {
                    throw new Error('Missing visual contract fields: ' + JSON.stringify(it.visual));
                }
                // Guard check: honoring own visual id, ignoring other ids
                if (!ConversationEngine.resolveVisualReference(it.visual.id, it)) {
                    throw new Error('Own visual ID rejected: ' + it.visual.id);
                }
                if (ConversationEngine.resolveVisualReference('vis_some_other_id', it) !== null) {
                    throw new Error('Foreign visual ID was NOT ignored!');
                }
                // Build prompt and ensure description is sent to LLM
                var built = ConversationEngine.buildConversationMessages({
                    item: it,
                    engineState: { itemNumber: 1, totalItems: 4, attempts: 1 },
                    history: [],
                    transcript: 'Great Pacific Garbage Patch'
                });
                var uPrompt = built.messages[built.messages.length - 1].content;
                if (uPrompt.indexOf(it.visual.description) === -1) {
                    throw new Error('Visual description missing from LLM prompt');
                }
                totalAdapted++;
            }
        }
        if (totalAdapted !== 12) throw new Error('Expected 12 GK picture items total, got ' + totalAdapted);
        print('GK_PICTURE_REFERENCE_OK');
        """
        res = run_jsc([self.grader_file, self.llm_file, self.conv_file, self.adapter_file, self.gk_data], test_script)
        self.assertIn("GK_PICTURE_REFERENCE_OK", res.stdout, f"Failed:\n{res.stdout}\n{res.stderr}")

    def test_science_visual_questions_generic_adapter(self):
        """Generic schema adapter handles Science image questions cleanly."""
        test_script = """
        if (typeof VisualAdapter === 'undefined') throw new Error('VisualAdapter not defined');
        if (typeof CHAPTER_L2_ANIMALS === 'undefined') throw new Error('CHAPTER_L2_ANIMALS not loaded');

        var items = VisualAdapter.adaptScienceQuestions(CHAPTER_L2_ANIMALS, '../science/');
        var visualItems = items.filter(function(it) { return !!it.visual; });
        if (visualItems.length !== 5) {
            throw new Error('Expected 5 visual items in Science L2 Animals, got ' + visualItems.length);
        }
        var jaw = visualItems[0];
        if (jaw.visual.kind !== 'image' || jaw.visual.ref.indexOf('../science/images/') !== 0) {
            throw new Error('Unexpected Science image ref: ' + JSON.stringify(jaw.visual));
        }
        if (!jaw.visual.description || jaw.visual.description.length < 10) {
            throw new Error('Science visual missing plain text description');
        }
        print('SCIENCE_VISUAL_ADAPTER_OK');
        """
        res = run_jsc([self.adapter_file, self.sci_l2], test_script)
        self.assertIn("SCIENCE_VISUAL_ADAPTER_OK", res.stdout, f"Failed:\n{res.stdout}\n{res.stderr}")

    def test_science_all_chapters_options_and_non_spoiler_descriptions(self):
        """Phase 2: All Science chapters adapt with options, requiresOptions, and spoiler-free visual descriptions."""
        sci_files = sorted((PROJECT_ROOT / 'science' / 'data').glob('chapter_*.js'))
        test_script = """
        if (typeof VisualAdapter === 'undefined') throw new Error('VisualAdapter not defined');
        var chapters = [
            typeof CHAPTER_L2_ANIMALS !== 'undefined' ? CHAPTER_L2_ANIMALS : null,
            typeof CHAPTER_L3_SKELETAL !== 'undefined' ? CHAPTER_L3_SKELETAL : null,
            typeof CHAPTER_L4_NERVOUS !== 'undefined' ? CHAPTER_L4_NERVOUS : null,
            typeof CHAPTER_L5_HEALTH !== 'undefined' ? CHAPTER_L5_HEALTH : null,
            typeof CHAPTER_L7_AIR_WATER !== 'undefined' ? CHAPTER_L7_AIR_WATER : null,
            typeof CHAPTER_L11_ROCKS !== 'undefined' ? CHAPTER_L11_ROCKS : null,
            typeof CHAPTER_L13_MATTER !== 'undefined' ? CHAPTER_L13_MATTER : null
        ].filter(Boolean);

        var totalVisuals = 0;
        var foundChoiceWithOptions = false;
        chapters.forEach(function(ch) {
            var items = VisualAdapter.adaptScienceQuestions(ch, '../science/');
            items.forEach(function(it) {
                if (it.visual) {
                    totalVisuals++;
                    if (!it.visual.description || it.visual.description.length < 10) {
                        throw new Error('Empty visual description on ' + it.id);
                    }
                    // Ensure choices were preserved
                    if (it.id === 'l3_ws1_q1') {
                        if (!Array.isArray(it.options) || it.options.length < 4 || !it.requiresOptions) {
                            throw new Error('Choice-based diagram item l3_ws1_q1 missing options/requiresOptions: ' + JSON.stringify(it));
                        }
                        foundChoiceWithOptions = true;
                    }
                }
            });
        });

        if (totalVisuals !== 57) throw new Error('Expected 57 total Science visual items, got ' + totalVisuals);
        if (!foundChoiceWithOptions) throw new Error('Did not inspect choice-required Science item l3_ws1_q1');
        print('SCIENCE_ALL_VISUALS_OK');
        """
        res = run_jsc([self.adapter_file] + sci_files, test_script)
        self.assertIn("SCIENCE_ALL_VISUALS_OK", res.stdout, f"Failed:\n{res.stdout}\n{res.stderr}")

    def test_sst_chapters_mixed_types_and_greenland_diagrams(self):
        """Phase 2: VisualAdapter.adaptSSTQuestions handles blank, tf, match, short, long & attaches Greenland diagrams."""
        sst_drc = PROJECT_ROOT / 'sst_chapters' / 'data' / 'chapter_l5_drc.js'
        sst_grn = PROJECT_ROOT / 'sst_chapters' / 'data' / 'chapter_l6_greenland.js'
        test_script = """
        if (typeof VisualAdapter.adaptSSTQuestions !== 'function') {
            throw new Error('VisualAdapter.adaptSSTQuestions missing');
        }
        var drcItems = VisualAdapter.adaptSSTQuestions(CHAPTER_L5_DRC, '../sst_chapters/');
        if (drcItems.length < 10) throw new Error('Expected >=10 DRC items, got ' + drcItems.length);

        var longItem = drcItems.find(function(it) { return it.id && it.id.indexOf('drc_l1') === 0; });
        if (!longItem || longItem.type !== 'open' || !longItem.rubric || longItem.rubric.indexOf('Canopy') === -1) {
            throw new Error('Long answer DRC item invalid: ' + JSON.stringify(longItem));
        }
        var tfItem = drcItems.find(function(it) { return it.id === 'drc_tf1'; });
        if (!tfItem || tfItem.type !== 'closed' || tfItem.expected !== 'False') {
            throw new Error('TF DRC item invalid: ' + JSON.stringify(tfItem));
        }

        var grnItems = VisualAdapter.adaptSSTQuestions(CHAPTER_L6_GREENLAND, '../sst_chapters/');
        var withImg = grnItems.filter(function(it) { return it.visual && it.visual.kind === 'image'; });
        if (withImg.length < 3) {
            throw new Error('Expected >=3 Greenland diagram visual attachments, got ' + withImg.length);
        }
        print('SST_ADAPTER_OK');
        """
        res = run_jsc([self.adapter_file, sst_drc, sst_grn], test_script)
        self.assertIn("SST_ADAPTER_OK", res.stdout, f"Failed:\n{res.stdout}\n{res.stderr}")

    def test_map_svg_adapter_strips_answer_labels(self):
        """Phase 2: VisualAdapter.adaptMapQuestion builds sanitized unlabeled SVG visual cards for maps."""
        test_script = """
        if (typeof VisualAdapter.adaptMapQuestion !== 'function') {
            throw new Error('VisualAdapter.adaptMapQuestion missing');
        }
        var fakeMap = {
            id: 'saudiArabia',
            title: 'Saudi Arabia & Neighbours',
            viewBox: '0 0 750 650',
            regions: [
                { id: 'bg', name: 'Surrounding Region', isBackground: true, color: '#94a3c8', path: 'M 0,0 L 100,0 L 100,100 Z' },
                { id: 'jordan', name: 'Jordan', direction: 'North', info: 'Capital: Amman.', color: '#3b82f6', path: 'M 10,10 L 50,10 L 50,50 Z' },
                { id: 'oman', name: 'Oman', direction: 'South', info: 'Capital: Muscat.', color: '#10b981', path: 'M 60,60 L 90,60 L 90,90 Z' }
            ]
        };
        var item = VisualAdapter.adaptMapQuestion(fakeMap, fakeMap.regions[1]);
        if (!item || !item.visual || item.visual.kind !== 'svg') {
            throw new Error('Expected SVG visual map item: ' + JSON.stringify(item));
        }
        if (item.visual.ref.indexOf('<svg') === -1 || item.visual.ref.indexOf('Jordan') !== -1 || item.visual.description.indexOf('Jordan') !== -1) {
            throw new Error('Answer leaked in SVG or visual description: ' + JSON.stringify(item.visual));
        }
        if (item.visual.description.indexOf('North') === -1) {
            throw new Error('Map visual description should give non-spoiler position clue (North)');
        }
        var html = VisualAdapter.renderVisualCardHtml(item.visual);
        if (html.indexOf('conv-visual-svg') === -1 || html.indexOf('conv-visual-tap') === -1) {
            throw new Error('SVG visual card missing tap-to-enlarge markup: ' + html);
        }
        print('MAP_SVG_ADAPTER_OK');
        """
        res = run_jsc([self.adapter_file], test_script)
        self.assertIn("MAP_SVG_ADAPTER_OK", res.stdout, f"Failed:\n{res.stdout}\n{res.stderr}")

    def test_hindi_chitra_scenes_adapter_and_dual_visuals(self):
        """Phase 2: VisualAdapter.adaptHindiChitraScenes adapts all 6 Chitra Varnan scenes with dual photo/SVG support."""
        chitra_file = PROJECT_ROOT / 'hindi_vyakaran' / 'data' / 'chitra_varnan.js'
        test_script = """
        if (typeof VisualAdapter.adaptHindiChitraScenes !== 'function') {
            throw new Error('VisualAdapter.adaptHindiChitraScenes missing');
        }
        if (typeof SCENE_DATA === 'undefined') throw new Error('SCENE_DATA not loaded');
        var items = VisualAdapter.adaptHindiChitraScenes(SCENE_DATA, '../hindi_vyakaran/');
        if (items.length !== 6) throw new Error('Expected 6 Chitra Varnan scenes, got ' + items.length);
        var first = items[0];
        if (first.lang !== 'hi-IN' || first.type !== 'open') {
            throw new Error('Expected hi-IN open item: ' + JSON.stringify(first));
        }
        if (!first.visual || !first.visual.ref || first.visual.ref.indexOf('../hindi_vyakaran/images/') !== 0 || !first.visual.altSvg) {
            throw new Error('Expected realImage ref + altSvg fallback on Chitra item: ' + JSON.stringify(first.visual));
        }
        var html = VisualAdapter.renderVisualCardHtml(first.visual);
        if (html.indexOf('conv-visual-mode-toggle') === -1) {
            throw new Error('Expected Photo/Cartoon toggle button for dual visual card: ' + html);
        }
        print('HINDI_CHITRA_ADAPTER_OK');
        """
        res = run_jsc([self.adapter_file, chitra_file], test_script)
        self.assertIn("HINDI_CHITRA_ADAPTER_OK", res.stdout, f"Failed:\n{res.stdout}\n{res.stderr}")

    def test_conversation_ui_persists_inline_visual_across_questions(self):
        """Science Q2 diagram stays rendered inside Q2 bubble even after Q3 (no visual) starts."""
        sci_l3 = PROJECT_ROOT / 'science' / 'data' / 'chapter_l3_skeletal.js'
        llm_file = PROJECT_ROOT / 'shared' / 'js' / 'llm-providers.js'
        grader_file = PROJECT_ROOT / 'shared' / 'js' / 'grader.js'
        conv_file = PROJECT_ROOT / 'shared' / 'js' / 'conversation.js'
        audio_file = PROJECT_ROOT / 'shared' / 'js' / 'conversation-audio.js'
        ui_file = PROJECT_ROOT / 'shared' / 'js' / 'conversation-ui.js'

        test_script = """
        // Stateful in-memory localStorage for settings persistence
        var _store = {};
        localStorage.getItem = function(k) { return Object.prototype.hasOwnProperty.call(_store, k) ? _store[k] : null; };
        localStorage.setItem = function(k, v) { _store[k] = String(v); };
        localStorage.removeItem = function(k) { delete _store[k]; };

        // Minimal interactive DOM tree stub for ConversationUI
        var nodesById = {};
        function createStubEl(tag) {
            var el = {
                tagName: (tag || 'div').toUpperCase(),
                id: '',
                className: '',
                style: {},
                children: [],
                attrs: {},
                dataset: {},
                listeners: {},
                _html: '',
                _text: '',
                parentNode: null,
                classList: {
                    add: function(c) { el.className = (el.className + ' ' + c).trim(); },
                    remove: function(c) { el.className = el.className.replace(c, '').trim(); },
                    contains: function(c) { return el.className.indexOf(c) !== -1; }
                },
                setAttribute: function(k, v) { el.attrs[k] = String(v); },
                getAttribute: function(k) { return el.attrs[k] || null; },
                addEventListener: function(ev, fn) { (el.listeners[ev] = el.listeners[ev] || []).push(fn); },
                appendChild: function(child) {
                    child.parentNode = el;
                    el.children.push(child);
                    if (child.id) nodesById[child.id] = child;
                    registerSubtreeIds(child);
                    return child;
                },
                removeChild: function(child) {
                    el.children = el.children.filter(function(c) { return c !== child; });
                    return child;
                },
                querySelector: function(sel) {
                    return el.querySelectorAll(sel)[0] || null;
                },
                querySelectorAll: function(sel) {
                    var out = [];
                    var cls = sel.indexOf('.') === 0 ? sel.slice(1) : null;
                    function walk(node) {
                        var h = node._html || '';
                        if (cls && ((node.className && node.className.indexOf(cls) !== -1) || h.indexOf(cls) !== -1)) {
                            out.push(node);
                        }
                        for (var i = 0; i < (node.children || []).length; i++) walk(node.children[i]);
                    }
                    walk(el);
                    return out;
                }
            };
            Object.defineProperty(el, 'innerHTML', {
                get: function() { return el._html; },
                set: function(v) {
                    el._html = String(v || '');
                    var re = /id=["']([^"']+)["']/g, m;
                    while ((m = re.exec(el._html)) !== null) {
                        if (!nodesById[m[1]]) nodesById[m[1]] = createStubEl('div');
                    }
                }
            });
            Object.defineProperty(el, 'textContent', {
                get: function() { return el._text; },
                set: function(v) { el._text = String(v || ''); el._html = el._text; }
            });
            return el;
        }
        function registerSubtreeIds(node) {
            if (node._html) {
                var re = /id=["']([^"']+)["']/g, m;
                while ((m = re.exec(node._html)) !== null) {
                    if (!nodesById[m[1]]) nodesById[m[1]] = createStubEl('div');
                }
            }
        }
        document.body = createStubEl('body');
        document.createElement = function(tag) { return createStubEl(tag); };
        document.getElementById = function(id) { return nodesById[id] || null; };
        window.addEventListener = function() {};
        window.removeEventListener = function() {};

        LLMProviders.saveSettings({ provider: 'ollama' });
        var items = VisualAdapter.adaptScienceQuestions(CHAPTER_L3_SKELETAL, '');
        var q1 = items[0]; // l3_ws1_q1 (has visual)
        var q2 = items[1]; // l3_ws1_q2 (has visual)
        var q3 = items[2]; // l3_ws1_q3 (NO visual)
        if (!q2 || !q2.visual || q2.visual.ref !== 'images/l3_ws1_hip_joint.png') {
            throw new Error('q2 missing visual: ' + JSON.stringify(q2));
        }

        var cardHtml = VisualAdapter.renderVisualCardHtml(q2.visual);
        if (cardHtml.indexOf('loading="eager"') === -1) {
            throw new Error('Expected eager image loading on conversation visual card: ' + cardHtml);
        }

        // Capture event handler passed to ConversationEngine.createEngine
        var capturedHooks = null;
        var origCreate = ConversationEngine.createEngine;
        ConversationEngine.createEngine = function(cfg) {
            capturedHooks = cfg;
            return {
                start: function() {},
                stop: function() {},
                pause: function() {},
                resume: function() {},
                setMuted: function() {},
                toggleMute: function() {},
                skipSpeaking: function() {},
                requestHint: function() {},
                requestOptions: function() {},
                skipItem: function() {},
                repeatItem: function() {},
                submitText: function() {},
                getState: function() { return 'ASKING'; }
            };
        };

        ConversationUI.open({
            topicId: 'l3',
            topicTitle: 'L-3 Skeletal',
            items: [q1, q2, q3],
            onResult: function() {},
            onUseClassicVoice: function() {}
        });

        capturedHooks.onEvent({ type: 'item', item: q2, index: 1, total: 3, state: 'ASKING', speaking: false, listening: false, muted: false });
        capturedHooks.onEvent({ type: 'tutor_say', text: 'Question 2: ' + q2.prompt, lang: 'en-IN', state: 'ASKING', speaking: true, listening: false, muted: false });
        // Now advance to Q3 which has NO visual
        capturedHooks.onEvent({ type: 'item', item: q3, index: 2, total: 3, state: 'ASKING', speaking: false, listening: false, muted: false });
        capturedHooks.onEvent({ type: 'tutor_say', text: 'Question 3: ' + q3.prompt, lang: 'en-IN', state: 'ASKING', speaking: true, listening: false, muted: false });

        function collectHtml(node) {
            var s = node._html || '';
            for (var i = 0; i < (node.children || []).length; i++) {
                s += collectHtml(node.children[i]);
            }
            return s;
        }
        var chatScroll = document.getElementById('conv-chat-scroll');
        var q2InlineVisuals = chatScroll.children.filter(function(row) {
            var txt = collectHtml(row);
            return txt.indexOf('images/l3_ws1_hip_joint.png') !== -1;
        });
        if (q2InlineVisuals.length === 0) {
            throw new Error('Q2 diagram vanished or was not rendered inline inside Q2 chat bubble!');
        }
        print('CONV_UI_INLINE_VISUAL_PERSISTS_OK');
        """
        res = run_jsc([self.adapter_file, sci_l3, llm_file, grader_file, conv_file, audio_file, ui_file], test_script)
        self.assertIn("CONV_UI_INLINE_VISUAL_PERSISTS_OK", res.stdout, f"Failed:\n{res.stdout}\n{res.stderr}")


if __name__ == '__main__':
    unittest.main()
