#!/usr/bin/env python3
"""
tests/test_hindi_anuchchhed.py — TDD & Regression Tests for Hindi Anuchchhed Lekhan
====================================================================================
Verifies Class 5 Hindi Paragraph Writing (अनुच्छेद लेखन) datasets, 10-star milestones,
interactive sequence builder, autosaved student drafts, single-paragraph guard,
state persistence, reset contract, Voice/Conversation hooks, and SW/UI wiring.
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
window.AudioContext = function() {
    return {
        createOscillator: function() { return { connect: function(){}, start: function(){}, stop: function(){}, frequency: { setValueAtTime: function(){} } }; },
        createGain: function() { return { connect: function(){}, gain: { setValueAtTime: function(){}, exponentialRampToValueAtTime: function(){} } }; },
        currentTime: 0,
        destination: {}
    };
};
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
        appendChild: function(){}, focus: function(){}, click: function(){},
        getContext: function(){ return { fillRect: function(){}, clearRect: function(){} }; }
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


class TestHindiAnuchchhed(unittest.TestCase):

    @classmethod
    def setUpClass(cls):
        if not JSC_BIN.exists():
            raise unittest.SkipTest("WebKit JSC not available on this platform")

    def test_anuchchhed_dataset_and_milestones_schema(self):
        """Verify Class 5 Anuchchhed rules, 6 topics, single-paragraph models, quiz pool, traps & 10 milestones."""
        anuch_file = PROJECT_ROOT / 'hindi_vyakaran' / 'data' / 'anuchchhed.js'
        milestones_file = PROJECT_ROOT / 'hindi_vyakaran' / 'data' / 'milestones.js'
        self.assertTrue(anuch_file.exists(), 'hindi_vyakaran/data/anuchchhed.js must exist')

        test_script = """
        if (!Array.isArray(ANUCHCHHED_RULES_DATA) || ANUCHCHHED_RULES_DATA.length !== 4) {
            throw new Error('ANUCHCHHED_RULES_DATA must have exactly 4 golden rules');
        }
        ANUCHCHHED_RULES_DATA.forEach(function(r, i) {
            if (!r.titleHi || !r.titleEn || !r.defHi || !r.defEn || !r.clueHi || !r.clueEn || !Array.isArray(r.examples) || r.examples.length < 2 || !r.trapHi) {
                throw new Error('Incomplete ANUCHCHHED_RULES_DATA at index ' + i);
            }
        });

        if (!Array.isArray(ANUCHCHHED_TOPICS) || ANUCHCHHED_TOPICS.length < 6) {
            throw new Error('Need >= 6 Class 5 topics in ANUCHCHHED_TOPICS');
        }
        ANUCHCHHED_TOPICS.forEach(function(t, i) {
            if (!t.id || !t.titleHi || !t.titleEn || !t.icon) {
                throw new Error('Missing topic metadata at index ' + i);
            }
            if (!Array.isArray(t.clues) || t.clues.length < 4) {
                throw new Error(t.id + ' needs >= 4 sanket bindu clues');
            }
            if (!Array.isArray(t.vocab) || t.vocab.length < 4) {
                throw new Error(t.id + ' needs >= 4 vocab helper words');
            }
            if (!Array.isArray(t.puzzleSteps) || t.puzzleSteps.length !== 4) {
                throw new Error(t.id + ' needs 4 ordered puzzleSteps');
            }
            if (!t.modelHi || !t.modelEn || t.modelHi.indexOf('\\n\\n') !== -1) {
                throw new Error(t.id + ' modelHi must be a single cohesive paragraph without double-newline breaks');
            }
            var wordCount = t.modelHi.trim().split(/\\s+/).length;
            if (wordCount < 55 || wordCount > 120) {
                throw new Error(t.id + ' Class 5 model wordCount out of range (55-120): ' + wordCount);
            }
        });

        if (!Array.isArray(ANUCHCHHED_QUIZ_POOL) || ANUCHCHHED_QUIZ_POOL.length < 12) {
            throw new Error('Need >= 12 Class 5 questions in ANUCHCHHED_QUIZ_POOL');
        }
        ANUCHCHHED_QUIZ_POOL.forEach(function(q, i) {
            if (!q.qHi || !q.qEn || !Array.isArray(q.options) || q.options.length !== 4 || typeof q.correct !== 'number' || q.correct < 0 || q.correct > 3 || !q.exp) {
                throw new Error('Invalid ANUCHCHHED_QUIZ_POOL at index ' + i);
            }
            var seen = {};
            q.options.forEach(function(o) { seen[String(o).trim()] = true; });
            if (Object.keys(seen).length !== 4) {
                throw new Error('Duplicate option in ANUCHCHHED_QUIZ_POOL at index ' + i);
            }
        });

        if (!HINDI_EXAM_TRAPS.anuchchhed || HINDI_EXAM_TRAPS.anuchchhed.length < 3) {
            throw new Error('HINDI_EXAM_TRAPS.anuchchhed must have >= 3 diagnostic traps');
        }
        if (!HINDI_MILESTONES.anuchchhed || HINDI_MILESTONES.anuchchhed.length !== 10) {
            throw new Error('HINDI_MILESTONES.anuchchhed must have exactly 10 milestones');
        }

        print('ANUCHCHHED_SCHEMA_OK');
        """
        res = run_jsc([anuch_file, milestones_file], test_script)
        self.assertIn("ANUCHCHHED_SCHEMA_OK", res.stdout, f"Anuchchhed schema failed:\n{res.stdout}\n{res.stderr}")

    def test_anuchchhed_runtime_progression_persistence_and_voice_hooks(self):
        """Verify Anuchchhed module switching, 0->10 milestones, draft autosave, reset, and Voice hooks."""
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
        hi_files = [
            PROJECT_ROOT / 'hindi_vyakaran' / 'data' / 'chitra_varnan.js',
            PROJECT_ROOT / 'hindi_vyakaran' / 'data' / 'vakyansh.js',
            PROJECT_ROOT / 'hindi_vyakaran' / 'data' / 'sangya.js',
            PROJECT_ROOT / 'hindi_vyakaran' / 'data' / 'kaal.js',
            PROJECT_ROOT / 'hindi_vyakaran' / 'data' / 'anuchchhed.js',
            PROJECT_ROOT / 'hindi_vyakaran' / 'data' / 'milestones.js',
            PROJECT_ROOT / 'hindi_vyakaran' / 'app.js',
        ]
        test_script = """
        var app = new HindiLearningApp();
        window.chitraApp = app;

        // 1. Initial Anuchchhed stars must be 0
        if (app.getModuleStars('anuchchhed') !== 0) {
            throw new Error('Initial anuchchhed stars should be 0, got ' + app.getModuleStars('anuchchhed'));
        }

        // 2. Switch module to anuchchhed & persist activeTopic/mode/drafts
        app.switchModule('anuchchhed', false);
        app.state.anuchchhedDrafts = { trees: 'पेड़ हमारे सच्चे मित्र हैं।' };
        app.saveAppState();
        var saved = JSON.parse(localStorage.getItem('cbse5_hindi_active_state') || '{}');
        if (saved.activeModule !== 'anuchchhed' || !saved.anuchchhedDrafts || saved.anuchchhedDrafts.trees !== 'पेड़ हमारे सच्चे मित्र हैं।') {
            throw new Error('Anuchchhed state/draft was not persisted properly: ' + JSON.stringify(saved));
        }

        // 3. Progress through all 10 milestones cleanly
        var d = app.getModuleProgressData('anuchchhed');
        d.rulesRead = { 0: true, 1: true, 2: true, 3: true }; // Stars 1, 2
        d.trapsDiagnosedCount = 2;                             // Star 3
        d.puzzlesCompletedCount = 3;                           // Stars 4, 5
        d.modelRevealedCount = 1;                              // Star 6
        d.draftsCompletedCount = 2;                            // Star 7
        d.quizCorrect = 8;                                     // Stars 8, 10
        d.quizTotalSolved = 10;                                // Star 9

        var starsFull = app.evaluateAndAwardStars('anuchchhed', true);
        if (starsFull !== 10) {
            throw new Error('Expected 10/10 Anuchchhed stars at full mastery, got ' + starsFull);
        }

        // 4. Reset stars back to 0 (INV-7)
        app.setModuleStars('anuchchhed', 0);
        if (app.getModuleStars('anuchchhed') !== 0) {
            throw new Error('Anuchchhed star reset to 0 failed');
        }

        // 5. Voice & Conversation hooks
        var items = window.getConversationItems('anuchchhed');
        if (!Array.isArray(items) || items.length < 12) {
            throw new Error('getConversationItems("anuchchhed") expected >= 12 items');
        }
        if (items[0].lang !== 'hi-IN') {
            throw new Error('Invalid Anuchchhed conversation item lang: ' + JSON.stringify(items[0]));
        }

        app.switchModule('anuchchhed', false);
        var vq = window.getVoiceQuestions();
        if (!vq || vq.length !== items.length || vq[0].id.indexOf('anuchchhed_q_') !== 0) {
            throw new Error('getVoiceQuestions() did not return anuchchhed pool when activeModule === "anuchchhed"');
        }

        app.state.moduleProgress.anuchchhed = {};
        window.onConversationResult({ id: items[0].id, verdict: 'correct', attempts: 1, hintsUsed: 0 });
        var prog = JSON.parse(localStorage.getItem('cbse5_hindi_module_progress') || '{}');
        if (!prog.anuchchhed || (prog.anuchchhed.quizCorrect || 0) < 1) {
            throw new Error('onConversationResult did not record Anuchchhed quiz progress');
        }

        print('ANUCHCHHED_RUNTIME_OK');
        """
        res = run_jsc(shared + hi_files, test_script)
        self.assertIn("ANUCHCHHED_RUNTIME_OK", res.stdout, f"Anuchchhed runtime failed:\n{res.stdout}\n{res.stderr}")

    def test_anuchchhed_html_curriculum_and_sw_wiring(self):
        """Verify Hindi HTML navigation, workspace, curriculum card, and service worker precache include Anuchchhed."""
        hi_html = (PROJECT_ROOT / 'hindi_vyakaran' / 'index.html').read_text(encoding='utf-8')
        for marker in ['nav-item-anuchchhed', 'anuchchhed-area', 'anuchchhed-workspace', 'data/anuchchhed.js']:
            self.assertIn(marker, hi_html, f'hindi_vyakaran/index.html missing {marker}')

        sw_js = (PROJECT_ROOT / 'sw.js').read_text(encoding='utf-8')
        self.assertIn('./hindi_vyakaran/data/anuchchhed.js', sw_js, 'sw.js must precache ./hindi_vyakaran/data/anuchchhed.js')

        curriculum_js = (PROJECT_ROOT / 'shared' / 'js' / 'curriculum.js').read_text(encoding='utf-8')
        self.assertIn('5 मुख्य विषय', curriculum_js, 'shared/js/curriculum.js should list 5 मुख्य विषय for Hindi')
        self.assertIn('अनुच्छेद', curriculum_js, 'shared/js/curriculum.js should mention अनुच्छेद in Hindi description')


if __name__ == '__main__':
    unittest.main()
