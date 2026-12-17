#!/usr/bin/env python3
"""
tests/test_subject_voice_hooks.py — Tests for Subject Voice & Conversation Hooks (Phases 3–5)
=================================================================================================
Verifies Science, Social Science Chapters, Social Science Maps, and Hindi Vyakaran
expose getVoiceQuestions, onVoiceResult, getConversationItems, and onConversationResult,
preserve visual cards, and deterministically update subject progress/stars.
"""

import unittest
import subprocess
import tempfile
from pathlib import Path

PROJECT_ROOT = Path(__file__).resolve().parent.parent
JSC_BIN = Path('/System/Library/Frameworks/JavaScriptCore.framework/Versions/Current/Helpers/jsc')

MOCK_BROWSER_JS = """
var window = this;
window.addEventListener = function() {};
window.removeEventListener = function() {};
window.scrollTo = function() {};
var _store = {};
var localStorage = {
    getItem: function(k) { return _store.hasOwnProperty(k) ? _store[k] : null; },
    setItem: function(k, v) { _store[k] = String(v); },
    removeItem: function(k) { delete _store[k]; }
};
window.localStorage = localStorage;
var console = { log: function(){}, warn: function(){}, error: function(){} };
function makeEl() {
    return {
        innerHTML: '', textContent: '', value: '', style: {}, className: '', dataset: {},
        classList: { add: function(){}, remove: function(){}, toggle: function(){}, contains: function(){ return false; } },
        setAttribute: function(){}, getAttribute: function(){ return ''; },
        addEventListener: function(){}, removeEventListener: function(){},
        querySelector: function(){ return makeEl(); }, querySelectorAll: function(){ return []; },
        appendChild: function(){}, focus: function(){}, click: function(){}
    };
}
var document = {
    body: makeEl(),
    head: makeEl(),
    getElementById: function() { return makeEl(); },
    querySelector: function() { return makeEl(); },
    querySelectorAll: function() { return []; },
    createElement: function() { return makeEl(); },
    addEventListener: function() {},
    removeEventListener: function() {}
};
window.document = document;
var navigator = { userAgent: 'test' };
var setTimeout = function() { return 1; };
var clearTimeout = function() {};
var setInterval = function() { return 1; };
var clearInterval = function() {};
var location = { href: '', protocol: 'http:', origin: 'http://localhost:11435' };
window.location = location;
"""


def run_jsc(source_files, test_script):
    f1 = tempfile.NamedTemporaryFile(suffix='_mock.js', mode='w', delete=False)
    f1.write(MOCK_BROWSER_JS)
    f1.close()

    f2 = tempfile.NamedTemporaryFile(suffix='_test.js', mode='w', delete=False)
    f2.write(test_script)
    f2.close()

    cmd = [str(JSC_BIN), f1.name] + [str(f) for f in source_files] + [f2.name]
    res = subprocess.run(cmd, capture_output=True, text=True)

    Path(f1.name).unlink(missing_ok=True)
    Path(f2.name).unlink(missing_ok=True)
    return res


class TestSubjectVoiceHooks(unittest.TestCase):

    def test_science_voice_and_conversation_hooks(self):
        """Phase 3: Science Master exposes Voice & Conversation hooks with 57 diagram visuals and deterministic state updates."""
        sci_html = (PROJECT_ROOT / 'science' / 'index.html').read_text(encoding='utf-8')
        for script_ref in ['classic-voice.js', 'conversation.js', 'conversation-audio.js', 'visual-adapter.js', 'conversation-ui.js']:
            self.assertIn(script_ref, sci_html, f'science/index.html missing {script_ref}')
        self.assertIn('conversation.css', sci_html, 'science/index.html missing conversation.css')

        shared = [
            PROJECT_ROOT / 'shared' / 'js' / 'grader.js',
            PROJECT_ROOT / 'shared' / 'js' / 'voice.js',
            PROJECT_ROOT / 'shared' / 'js' / 'llm-providers.js',
            PROJECT_ROOT / 'shared' / 'js' / 'conversation.js',
            PROJECT_ROOT / 'shared' / 'js' / 'conversation-audio.js',
            PROJECT_ROOT / 'shared' / 'js' / 'visual-adapter.js',
            PROJECT_ROOT / 'shared' / 'js' / 'conversation-ui.js',
            PROJECT_ROOT / 'shared' / 'js' / 'classic-voice.js',
        ]
        sci_data = [
            PROJECT_ROOT / 'science' / 'data' / 'chapter_l2_animals.js',
            PROJECT_ROOT / 'science' / 'data' / 'chapter_l3_skeletal.js',
            PROJECT_ROOT / 'science' / 'data' / 'chapter_l4_nervous.js',
            PROJECT_ROOT / 'science' / 'data' / 'chapter_l5_health.js',
            PROJECT_ROOT / 'science' / 'data' / 'chapter_l7_air_water.js',
            PROJECT_ROOT / 'science' / 'data' / 'chapter_l11_rocks.js',
            PROJECT_ROOT / 'science' / 'data' / 'chapter_l13_matter.js',
            PROJECT_ROOT / 'science' / 'data' / 'milestones.js',
            PROJECT_ROOT / 'science' / 'app.js',
        ]
        test_script = """
        if (typeof window.getVoiceQuestions !== 'function') throw new Error('Science getVoiceQuestions missing');
        if (typeof window.onVoiceResult !== 'function') throw new Error('Science onVoiceResult missing');
        if (typeof window.getConversationItems !== 'function') throw new Error('Science getConversationItems missing');
        if (typeof window.onConversationResult !== 'function') throw new Error('Science onConversationResult missing');
        if (typeof window.launchConversationMode !== 'function') throw new Error('Science launchConversationMode missing');

        var l3Items = window.getConversationItems('ch3_skeletal');
        var l3Visuals = l3Items.filter(function(it) { return it.visual && it.visual.kind === 'image'; });
        if (l3Visuals.length < 15) {
            throw new Error('Expected >=15 image visuals in ch3_skeletal, got ' + l3Visuals.length);
        }
        var sample = l3Items[0];
        if (!sample.id || !sample.prompt || !sample.expected || !Array.isArray(sample.accepted)) {
            throw new Error('Invalid Science conversation item: ' + JSON.stringify(sample));
        }

        // Verify corrected Freedom International School answer keys (L3 & L11)
        var l3q1 = l3Items.find(function(it) { return it.id === 'l3_ws1_q1'; });
        var l3q3 = l3Items.find(function(it) { return it.id === 'l3_ws1_q3'; });
        var l3ws3q1 = l3Items.find(function(it) { return it.id === 'l3_ws3_q1'; });
        var l3ws3q9 = l3Items.find(function(it) { return it.id === 'l3_ws3_q9'; });
        if (!l3q1 || l3q1.expected !== 'Tendon and ligament') {
            throw new Error('Expected l3_ws1_q1 answer Tendon and ligament, got: ' + JSON.stringify(l3q1));
        }
        if (!l3q3 || l3q3.expected !== 'Immovable') {
            throw new Error('Expected l3_ws1_q3 answer Immovable, got: ' + JSON.stringify(l3q3));
        }
        if (!l3ws3q1 || l3ws3q1.expected.indexOf('A-Humerus') === -1 || l3ws3q1.expected.indexOf('Q-Ball and socket') === -1) {
            throw new Error('Expected corrected labels on l3_ws3_q1, got: ' + JSON.stringify(l3ws3q1));
        }
        if (!l3ws3q9 || l3ws3q9.expected.indexOf('f: Gliding joint') === -1) {
            throw new Error('Expected f: Gliding joint on l3_ws3_q9, got: ' + JSON.stringify(l3ws3q9));
        }
        var l11Items = window.getConversationItems('ch11_rocks');
        var l11ws3 = l11Items.find(function(it) { return it.id === 'l11_ws3_q4'; });
        if (!l11ws3 || l11ws3.expected.indexOf('Thermal electricity') === -1) {
            throw new Error('Expected new L11 worksheet item l11_ws3_q4, got: ' + JSON.stringify(l11ws3));
        }

        // Deterministic progress recording (no LLM stars)
        window.onConversationResult({ id: sample.id, verdict: 'correct', attempts: 1, hintsUsed: 0 });
        var saved = JSON.parse(localStorage.getItem('cbse5_science_active_state') || '{}');
        if (!saved.answeredMap || !saved.answeredMap[sample.id] || !saved.answeredMap[sample.id].isCorrect) {
            throw new Error('onConversationResult did not persist Science answeredMap: ' + JSON.stringify(saved));
        }

        var voiceQs = window.getVoiceQuestions();
        if (!Array.isArray(voiceQs) || voiceQs.length === 0) throw new Error('Science getVoiceQuestions returned empty');

        print('SCIENCE_HOOKS_OK');
        """
        res = run_jsc(shared + sci_data, test_script)
        self.assertIn("SCIENCE_HOOKS_OK", res.stdout, f"Failed:\n{res.stdout}\n{res.stderr}")

    def test_sst_chapters_voice_and_conversation_hooks(self):
        """Phase 4A: SST Chapters exposes Voice & Conversation hooks across blank, tf, match, short, long & diagrams."""
        sst_html = (PROJECT_ROOT / 'sst_chapters' / 'index.html').read_text(encoding='utf-8')
        for script_ref in ['classic-voice.js', 'conversation.js', 'conversation-audio.js', 'visual-adapter.js', 'conversation-ui.js']:
            self.assertIn(script_ref, sst_html, f'sst_chapters/index.html missing {script_ref}')
        self.assertIn('conversation.css', sst_html, 'sst_chapters/index.html missing conversation.css')

        shared = [
            PROJECT_ROOT / 'shared' / 'js' / 'grader.js',
            PROJECT_ROOT / 'shared' / 'js' / 'voice.js',
            PROJECT_ROOT / 'shared' / 'js' / 'llm-providers.js',
            PROJECT_ROOT / 'shared' / 'js' / 'conversation.js',
            PROJECT_ROOT / 'shared' / 'js' / 'conversation-audio.js',
            PROJECT_ROOT / 'shared' / 'js' / 'visual-adapter.js',
            PROJECT_ROOT / 'shared' / 'js' / 'conversation-ui.js',
            PROJECT_ROOT / 'shared' / 'js' / 'classic-voice.js',
        ]
        sst_data = [
            PROJECT_ROOT / 'sst_chapters' / 'data' / 'chapter_l5_drc.js',
            PROJECT_ROOT / 'sst_chapters' / 'data' / 'chapter_l6_greenland.js',
            PROJECT_ROOT / 'sst_chapters' / 'data' / 'chapter_l7_saudi.js',
            PROJECT_ROOT / 'sst_chapters' / 'data' / 'chapter_l17_revolt1857.js',
            PROJECT_ROOT / 'sst_chapters' / 'data' / 'chapter_l18_struggle.js',
            PROJECT_ROOT / 'sst_chapters' / 'data' / 'chapter_l19_freedom.js',
            PROJECT_ROOT / 'sst_chapters' / 'data' / 'chapter_l20_government.js',
            PROJECT_ROOT / 'sst_chapters' / 'data' / 'milestones.js',
            PROJECT_ROOT / 'sst_chapters' / 'app.js',
        ]
        test_script = """
        // Simulate DOMContentLoaded initialization or inspect global hooks
        if (!window.sstApp && typeof SSTApp !== 'undefined') {
            window.sstApp = new SSTApp();
            window.sstApp.init();
        }
        if (typeof window.getVoiceQuestions !== 'function') throw new Error('SST getVoiceQuestions missing');
        if (typeof window.onVoiceResult !== 'function') throw new Error('SST onVoiceResult missing');
        if (typeof window.getConversationItems !== 'function') throw new Error('SST getConversationItems missing');
        if (typeof window.onConversationResult !== 'function') throw new Error('SST onConversationResult missing');

        var grnItems = window.getConversationItems('ch6_greenland');
        if (!grnItems || grnItems.length < 15) throw new Error('Expected >=15 Greenland items');
        var withImg = grnItems.filter(function(it) { return it.visual && it.visual.kind === 'image'; });
        if (withImg.length < 3) throw new Error('Expected >=3 Greenland diagram visuals, got ' + withImg.length);
        var openLong = grnItems.find(function(it) { return it.type === 'open' && it.rubric; });
        if (!openLong) throw new Error('Expected open/rubric SST items');

        window.onConversationResult({ id: grnItems[0].id, verdict: 'correct', attempts: 1, hintsUsed: 0 });
        var saved = JSON.parse(localStorage.getItem('cbse5_sst_active_state') || '{}');
        if (!saved.practiceAnswered || !saved.practiceAnswered[grnItems[0].id] || !saved.practiceAnswered[grnItems[0].id].correct) {
            throw new Error('onConversationResult did not persist SST practiceAnswered: ' + JSON.stringify(saved));
        }
        print('SST_CHAPTERS_HOOKS_OK');
        """
        res = run_jsc(shared + sst_data, test_script)
        self.assertIn("SST_CHAPTERS_HOOKS_OK", res.stdout, f"Failed:\n{res.stdout}\n{res.stderr}")

    def test_sst_maps_voice_and_conversation_hooks(self):
        """Phase 4B: Social Science Maps exposes SVG Map Conversation & Classic Voice hooks."""
        map_html = (PROJECT_ROOT / 'social_sicence_maps' / 'index.html').read_text(encoding='utf-8')
        for script_ref in ['classic-voice.js', 'conversation.js', 'conversation-audio.js', 'visual-adapter.js', 'conversation-ui.js']:
            self.assertIn(script_ref, map_html, f'social_sicence_maps/index.html missing {script_ref}')
        self.assertIn('conversation.css', map_html, 'social_sicence_maps/index.html missing conversation.css')

        shared = [
            PROJECT_ROOT / 'shared' / 'js' / 'grader.js',
            PROJECT_ROOT / 'shared' / 'js' / 'voice.js',
            PROJECT_ROOT / 'shared' / 'js' / 'llm-providers.js',
            PROJECT_ROOT / 'shared' / 'js' / 'conversation.js',
            PROJECT_ROOT / 'shared' / 'js' / 'conversation-audio.js',
            PROJECT_ROOT / 'shared' / 'js' / 'visual-adapter.js',
            PROJECT_ROOT / 'shared' / 'js' / 'conversation-ui.js',
            PROJECT_ROOT / 'shared' / 'js' / 'classic-voice.js',
            PROJECT_ROOT / 'social_sicence_maps' / 'app.js',
        ]
        test_script = """
        if (typeof window.getVoiceQuestions !== 'function') throw new Error('Maps getVoiceQuestions missing');
        if (typeof window.onVoiceResult !== 'function') throw new Error('Maps onVoiceResult missing');
        if (typeof window.getConversationItems !== 'function') throw new Error('Maps getConversationItems missing');
        if (typeof window.onConversationResult !== 'function') throw new Error('Maps onConversationResult missing');

        var saudiItems = window.getConversationItems('saudiArabia');
        if (!Array.isArray(saudiItems) || saudiItems.length < 5) {
            throw new Error('Expected >=5 Saudi map items, got ' + (saudiItems ? saudiItems.length : 0));
        }
        var sample = saudiItems[0];
        if (!sample.visual || sample.visual.kind !== 'svg' || sample.visual.ref.indexOf('<svg') === -1) {
            throw new Error('Expected SVG visual card on map item: ' + JSON.stringify(sample));
        }
        if (sample.visual.ref.indexOf(sample.expected) !== -1 || sample.visual.description.indexOf(sample.expected) !== -1) {
            throw new Error('Map SVG/description leaked answer name: ' + sample.expected);
        }

        window.onConversationResult({ id: sample.id, verdict: 'correct', attempts: 1, hintsUsed: 0 });
        var prog = JSON.parse(localStorage.getItem('sst-map-progress') || '{}');
        if (!prog.saudiArabia || prog.saudiArabia.correct < 1) {
            throw new Error('onConversationResult did not update sst-map-progress: ' + JSON.stringify(prog));
        }
        print('SST_MAPS_HOOKS_OK');
        """
        res = run_jsc(shared, test_script)
        self.assertIn("SST_MAPS_HOOKS_OK", res.stdout, f"Failed:\n{res.stdout}\n{res.stderr}")

    def test_hindi_vyakaran_voice_and_conversation_hooks(self):
        """Phase 5: Hindi Vyakaran exposes hi-IN Voice & Conversation hooks for Vakyansh, Sangya & Chitra Varnan."""
        hi_html = (PROJECT_ROOT / 'hindi_vyakaran' / 'index.html').read_text(encoding='utf-8')
        for script_ref in ['classic-voice.js', 'conversation.js', 'conversation-audio.js', 'visual-adapter.js', 'conversation-ui.js']:
            self.assertIn(script_ref, hi_html, f'hindi_vyakaran/index.html missing {script_ref}')
        self.assertIn('conversation.css', hi_html, 'hindi_vyakaran/index.html missing conversation.css')

        shared = [
            PROJECT_ROOT / 'shared' / 'js' / 'grader.js',
            PROJECT_ROOT / 'shared' / 'js' / 'voice.js',
            PROJECT_ROOT / 'shared' / 'js' / 'llm-providers.js',
            PROJECT_ROOT / 'shared' / 'js' / 'conversation.js',
            PROJECT_ROOT / 'shared' / 'js' / 'conversation-audio.js',
            PROJECT_ROOT / 'shared' / 'js' / 'visual-adapter.js',
            PROJECT_ROOT / 'shared' / 'js' / 'conversation-ui.js',
            PROJECT_ROOT / 'shared' / 'js' / 'classic-voice.js',
        ]
        hi_data = [
            PROJECT_ROOT / 'hindi_vyakaran' / 'data' / 'chitra_varnan.js',
            PROJECT_ROOT / 'hindi_vyakaran' / 'data' / 'vakyansh.js',
            PROJECT_ROOT / 'hindi_vyakaran' / 'data' / 'sangya.js',
            PROJECT_ROOT / 'hindi_vyakaran' / 'data' / 'kaal.js',
            PROJECT_ROOT / 'hindi_vyakaran' / 'data' / 'anuchchhed.js',
            PROJECT_ROOT / 'hindi_vyakaran' / 'data' / 'milestones.js',
            PROJECT_ROOT / 'hindi_vyakaran' / 'app.js',
        ]
        test_script = """
        if (!window.chitraApp && typeof HindiLearningApp !== 'undefined') {
            window.chitraApp = new HindiLearningApp();
        }
        if (typeof window.getVoiceQuestions !== 'function') throw new Error('Hindi getVoiceQuestions missing');
        if (typeof window.onVoiceResult !== 'function') throw new Error('Hindi onVoiceResult missing');
        if (typeof window.getConversationItems !== 'function') throw new Error('Hindi getConversationItems missing');
        if (typeof window.onConversationResult !== 'function') throw new Error('Hindi onConversationResult missing');

        // 1. Vakyansh items
        var vakItems = window.getConversationItems('vakyansh');
        if (!vakItems || vakItems.length < 5 || vakItems[0].lang !== 'hi-IN') {
            throw new Error('Invalid Vakyansh conversation items');
        }

        // 2. Sangya items strip English parentheticals into accepted synonyms cleanly
        var sanItems = window.getConversationItems('sangya');
        if (!sanItems || sanItems.length < 10) throw new Error('Expected >=10 Sangya items');
        if (sanItems[0].accepted.indexOf('संज्ञा') === -1) {
            throw new Error('Expected stripped Hindi core noun in Sangya accepted: ' + JSON.stringify(sanItems[0].accepted));
        }

        // 3. Chitra Varnan 6 open visual scenes with real photo + SVG cartoon & clean Hindi text (no [object Object])
        var chitraItems = window.getConversationItems('chitra');
        if (!chitraItems || chitraItems.length !== 6) {
            throw new Error('Expected 6 Chitra Varnan items, got ' + (chitraItems ? chitraItems.length : 0));
        }
        var park = chitraItems[0];
        if (park.lang !== 'hi-IN' || park.type !== 'open' || !park.visual || park.visual.kind !== 'image' || !park.visual.altSvg) {
            throw new Error('Invalid Chitra conversation item: ' + JSON.stringify(park));
        }
        if (park.explanation.indexOf('[object') !== -1 || park.rubric.indexOf('[object') !== -1 || park.explanation.length < 20) {
            throw new Error('Chitra modelAnswer extraction failed: ' + park.explanation);
        }

        window.onConversationResult({ id: vakItems[0].id, verdict: 'correct', attempts: 1, hintsUsed: 0 });
        var prog = JSON.parse(localStorage.getItem('cbse5_hindi_module_progress') || '{}');
        if (!prog.vakyansh || (prog.vakyansh.quizCorrect || 0) < 1) {
            throw new Error('onConversationResult did not update Hindi vakyansh progress: ' + JSON.stringify(prog));
        }
        print('HINDI_HOOKS_OK');
        """
        res = run_jsc(shared + hi_data, test_script)
        self.assertIn("HINDI_HOOKS_OK", res.stdout, f"Failed:\n{res.stdout}\n{res.stderr}")

    def test_maths_voice_and_conversation_hooks(self):
        """Maths Master exposes en-IN Voice & Conversation hooks across static and dynamic topics."""
        maths_html = (PROJECT_ROOT / 'maths' / 'index.html').read_text(encoding='utf-8')
        for script_ref in ['classic-voice.js', 'conversation.js', 'conversation-audio.js', 'visual-adapter.js', 'conversation-ui.js']:
            self.assertIn(script_ref, maths_html, f'maths/index.html missing {script_ref}')
        self.assertIn('conversation.css', maths_html, 'maths/index.html missing conversation.css')

        shared = [
            PROJECT_ROOT / 'shared' / 'js' / 'sound.js',
            PROJECT_ROOT / 'shared' / 'js' / 'confetti.js',
            PROJECT_ROOT / 'shared' / 'js' / 'drawer.js',
            PROJECT_ROOT / 'shared' / 'js' / 'storage.js',
            PROJECT_ROOT / 'shared' / 'js' / 'grader.js',
            PROJECT_ROOT / 'shared' / 'js' / 'voice.js',
            PROJECT_ROOT / 'shared' / 'js' / 'llm-providers.js',
            PROJECT_ROOT / 'shared' / 'js' / 'conversation.js',
            PROJECT_ROOT / 'shared' / 'js' / 'conversation-audio.js',
            PROJECT_ROOT / 'shared' / 'js' / 'visual-adapter.js',
            PROJECT_ROOT / 'shared' / 'js' / 'conversation-ui.js',
            PROJECT_ROOT / 'shared' / 'js' / 'classic-voice.js',
        ]
        maths_files = [
            PROJECT_ROOT / 'maths' / 'engines' / 'solvers.js',
            PROJECT_ROOT / 'maths' / 'engines' / 'tables_lab.js',
            PROJECT_ROOT / 'maths' / 'engines' / 'fractions_lab.js',
            PROJECT_ROOT / 'maths' / 'data' / 'topic1_hcf_lcm.js',
            PROJECT_ROOT / 'maths' / 'data' / 'topic2_divisibility.js',
            PROJECT_ROOT / 'maths' / 'data' / 'topic3_expressions.js',
            PROJECT_ROOT / 'maths' / 'data' / 'topic4_patterns.js',
            PROJECT_ROOT / 'maths' / 'data' / 'topic5_geometry.js',
            PROJECT_ROOT / 'maths' / 'data' / 'topic_tables.js',
            PROJECT_ROOT / 'maths' / 'data' / 'topic_fractions.js',
            PROJECT_ROOT / 'maths' / 'data' / 'topic_revision.js',
            PROJECT_ROOT / 'maths' / 'data' / 'topic8_area.js',
            PROJECT_ROOT / 'maths' / 'data' / 'topic9_volume.js',
            PROJECT_ROOT / 'maths' / 'app.js',
        ]
        test_script = """
        if (typeof window.getVoiceQuestions !== 'function') throw new Error('Maths getVoiceQuestions missing');
        if (typeof window.onVoiceResult !== 'function') throw new Error('Maths onVoiceResult missing');
        if (typeof window.getConversationItems !== 'function') throw new Error('Maths getConversationItems missing');
        if (typeof window.onConversationResult !== 'function') throw new Error('Maths onConversationResult missing');
        if (typeof window.launchConversationMode !== 'function') throw new Error('Maths launchConversationMode missing');

        var hcfItems = window.getConversationItems('factors_multiples_hcf_lcm');
        if (!Array.isArray(hcfItems) || hcfItems.length < 10) {
            throw new Error('Expected >=10 HCF/LCM conversation items, got ' + (hcfItems ? hcfItems.length : 0));
        }
        var sample = hcfItems[0];
        if (!sample.id || !sample.prompt || !sample.expected || !Array.isArray(sample.accepted) || sample.lang !== 'en-IN') {
            throw new Error('Invalid Maths conversation item: ' + JSON.stringify(sample));
        }

        var tablesItems = window.getConversationItems('tables_speed_master');
        if (!Array.isArray(tablesItems) || tablesItems.length < 10) {
            throw new Error('Expected >=10 dynamic Tables items, got ' + (tablesItems ? tablesItems.length : 0));
        }
        if (tablesItems[0].spokenPrompt.indexOf('×') !== -1) {
            throw new Error('Expected math × operator spoken cleanly as words in spokenPrompt: ' + tablesItems[0].spokenPrompt);
        }

        state.currentTopic = 'factors_multiples_hcf_lcm';
        state.activeMode = 'practice';
        window.onConversationResult({ id: sample.id, verdict: 'correct', attempts: 1, hintsUsed: 0 });
        var active = JSON.parse(localStorage.getItem('cbse5_maths_active_state') || '{}');
        if (!active.topicProgress || !active.topicProgress.factors_multiples_hcf_lcm || active.topicProgress.factors_multiples_hcf_lcm.totalSolved < 1) {
            throw new Error('onConversationResult did not update cbse5_maths_active_state: ' + JSON.stringify(active));
        }
        print('MATHS_HOOKS_OK');
        """
        res = run_jsc(shared + maths_files, test_script)
        self.assertIn("MATHS_HOOKS_OK", res.stdout, f"Failed:\n{res.stdout}\n{res.stderr}")

    def test_gk_voice_and_conversation_hooks(self):
        """GK Master exposes en-IN Voice & Conversation hooks including Picture Rounds."""
        gk_html = (PROJECT_ROOT / 'general_knowledge' / 'index.html').read_text(encoding='utf-8')
        for script_ref in ['classic-voice.js', 'conversation.js', 'conversation-audio.js', 'visual-adapter.js', 'conversation-ui.js']:
            self.assertIn(script_ref, gk_html, f'general_knowledge/index.html missing {script_ref}')
        self.assertIn('conversation.css', gk_html, 'general_knowledge/index.html missing conversation.css')

        shared = [
            PROJECT_ROOT / 'shared' / 'js' / 'storage.js',
            PROJECT_ROOT / 'shared' / 'js' / 'grader.js',
            PROJECT_ROOT / 'shared' / 'js' / 'voice.js',
            PROJECT_ROOT / 'shared' / 'js' / 'llm-providers.js',
            PROJECT_ROOT / 'shared' / 'js' / 'conversation.js',
            PROJECT_ROOT / 'shared' / 'js' / 'conversation-audio.js',
            PROJECT_ROOT / 'shared' / 'js' / 'visual-adapter.js',
            PROJECT_ROOT / 'shared' / 'js' / 'conversation-ui.js',
            PROJECT_ROOT / 'shared' / 'js' / 'classic-voice.js',
        ]
        gk_files = [
            PROJECT_ROOT / 'general_knowledge' / 'data.js',
            PROJECT_ROOT / 'general_knowledge' / 'app.js',
        ]
        test_script = """
        if (typeof window.getVoiceQuestions !== 'function') throw new Error('GK getVoiceQuestions missing');
        if (typeof window.onVoiceResult !== 'function') throw new Error('GK onVoiceResult missing');
        if (typeof window.getConversationItems !== 'function') throw new Error('GK getConversationItems missing');
        if (typeof window.onConversationResult !== 'function') throw new Error('GK onConversationResult missing');
        if (typeof window.launchConversationMode !== 'function') throw new Error('GK launchConversationMode missing');

        var juneItems = window.getConversationItems('june');
        if (!Array.isArray(juneItems) || juneItems.length < 14) {
            throw new Error('Expected 14 June items (10 quiz + 4 picture), got ' + (juneItems ? juneItems.length : 0));
        }
        var picItem = juneItems.find(function(it) { return it.visual && it.visual.kind === 'custom'; });
        if (!picItem || !picItem.expected) {
            throw new Error('Expected visual picture round item in GK June items: ' + JSON.stringify(juneItems));
        }

        AppState.activeMonth = 'june';
        window.onConversationResult({ id: juneItems[0].id, verdict: 'correct', attempts: 1, hintsUsed: 0 });
        window.onConversationResult({ id: picItem.id, verdict: 'correct', attempts: 1, hintsUsed: 0 });
        var active = JSON.parse(localStorage.getItem('cbse5_gk_active_state') || '{}');
        if (!active.quizSession || active.quizSession.correctCount < 1) {
            throw new Error('onConversationResult did not update GK quizSession: ' + JSON.stringify(active));
        }
        if (!active.pictureSession || active.pictureSession.correctCount < 1) {
            throw new Error('onConversationResult did not update GK pictureSession: ' + JSON.stringify(active));
        }
        print('GK_HOOKS_OK');
        """
        res = run_jsc(shared + gk_files, test_script)
        self.assertIn("GK_HOOKS_OK", res.stdout, f"Failed:\n{res.stdout}\n{res.stderr}")


if __name__ == '__main__':
    unittest.main()
