#!/usr/bin/env python3
"""
tests/test_hindi_kaal.py — TDD & Regression Tests for Hindi Vyakaran Kaal (काल)
=================================================================================
Verifies Class 5 Hindi Grammar Kaal (भूतकाल, वर्तमानकाल, भविष्यत् काल) datasets,
10-star milestone progression, state persistence, reset contract, Voice/Conversation
hooks, and HTML/curriculum/service-worker wiring via WebKit JSC simulation.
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


class TestHindiKaal(unittest.TestCase):

    @classmethod
    def setUpClass(cls):
        if not JSC_BIN.exists():
            raise unittest.SkipTest("WebKit JSC not available on this platform")

    def test_kaal_dataset_and_milestones_schema(self):
        """Verify Class 5 Kaal data arrays, exam traps, and 10 milestones exist and are well-formed."""
        kaal_file = PROJECT_ROOT / 'hindi_vyakaran' / 'data' / 'kaal.js'
        milestones_file = PROJECT_ROOT / 'hindi_vyakaran' / 'data' / 'milestones.js'
        self.assertTrue(kaal_file.exists(), 'hindi_vyakaran/data/kaal.js must exist')

        test_script = """
        if (!Array.isArray(KAAL_TYPES_DATA) || KAAL_TYPES_DATA.length !== 3) {
            throw new Error('KAAL_TYPES_DATA must have exactly 3 tense types (भूत, वर्तमान, भविष्यत्)');
        }
        var typeIds = KAAL_TYPES_DATA.map(function(t) { return t.id; });
        ['past', 'present', 'future'].forEach(function(id) {
            if (typeIds.indexOf(id) === -1) throw new Error('Missing Kaal type: ' + id);
        });
        KAAL_TYPES_DATA.forEach(function(t, i) {
            if (!t.nameHi || !t.nameEn || !t.defHi || !t.defEn || !t.clueHi || !t.clueEn || !Array.isArray(t.examples) || t.examples.length < 4 || !t.trapHi) {
                throw new Error('Incomplete KAAL_TYPES_DATA entry at index ' + i);
            }
        });

        if (!Array.isArray(KAAL_TRANSFORM_DATA) || KAAL_TRANSFORM_DATA.length < 8) {
            throw new Error('Need >= 8 rows in KAAL_TRANSFORM_DATA');
        }
        KAAL_TRANSFORM_DATA.forEach(function(row, i) {
            if (!row.root || !row.category || !row.past || !row.present || !row.future || !row.en) {
                throw new Error('Incomplete KAAL_TRANSFORM_DATA entry at index ' + i);
            }
        });

        if (!Array.isArray(KAAL_COMPARISON_DATA) || KAAL_COMPARISON_DATA.length < 4) {
            throw new Error('Need >= 4 pairs in KAAL_COMPARISON_DATA');
        }

        if (!Array.isArray(KAAL_SORT_ITEMS) || KAAL_SORT_ITEMS.length < 15) {
            throw new Error('Need >= 15 items in KAAL_SORT_ITEMS');
        }
        var counts = { past: 0, present: 0, future: 0 };
        KAAL_SORT_ITEMS.forEach(function(it, i) {
            if (!it.sentence || !it.verbHint || !it.en || !counts.hasOwnProperty(it.type)) {
                throw new Error('Invalid KAAL_SORT_ITEMS entry at index ' + i);
            }
            counts[it.type]++;
        });
        if (counts.past < 5 || counts.present < 5 || counts.future < 5) {
            throw new Error('KAAL_SORT_ITEMS must be balanced across all 3 tenses: ' + JSON.stringify(counts));
        }

        if (!Array.isArray(KAAL_QUIZ_POOL) || KAAL_QUIZ_POOL.length < 15) {
            throw new Error('Need >= 15 Class 5 questions in KAAL_QUIZ_POOL');
        }
        KAAL_QUIZ_POOL.forEach(function(q, i) {
            if (!q.qHi || !q.qEn || !Array.isArray(q.options) || q.options.length !== 4 || typeof q.correct !== 'number' || q.correct < 0 || q.correct > 3 || !q.exp) {
                throw new Error('Invalid KAAL_QUIZ_POOL entry at index ' + i);
            }
            var seen = {};
            q.options.forEach(function(o) { seen[String(o).trim()] = true; });
            if (Object.keys(seen).length !== 4) {
                throw new Error('Duplicate option in KAAL_QUIZ_POOL at index ' + i);
            }
        });

        if (!Array.isArray(KAAL_CHALLENGE_POOL) || KAAL_CHALLENGE_POOL.length < 15) {
            throw new Error('Need >= 15 items in KAAL_CHALLENGE_POOL');
        }

        if (!HINDI_EXAM_TRAPS.kaal || HINDI_EXAM_TRAPS.kaal.length < 3) {
            throw new Error('HINDI_EXAM_TRAPS.kaal must have >= 3 diagnostic traps');
        }
        if (!HINDI_MILESTONES.kaal || HINDI_MILESTONES.kaal.length !== 10) {
            throw new Error('HINDI_MILESTONES.kaal must have exactly 10 milestones');
        }

        print('KAAL_SCHEMA_OK');
        """
        res = run_jsc([kaal_file, milestones_file], test_script)
        self.assertIn("KAAL_SCHEMA_OK", res.stdout, f"Kaal schema check failed:\n{res.stdout}\n{res.stderr}")

    def test_kaal_runtime_progression_persistence_and_voice_hooks(self):
        """Verify Kaal module switching, 0->10 star milestones, reset, state persistence, and Voice hooks."""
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
            PROJECT_ROOT / 'hindi_vyakaran' / 'data' / 'milestones.js',
            PROJECT_ROOT / 'hindi_vyakaran' / 'app.js',
        ]
        test_script = """
        var app = new HindiLearningApp();
        window.chitraApp = app;

        // 1. Initial Kaal stars must be 0
        if (app.getModuleStars('kaal') !== 0) {
            throw new Error('Initial kaal stars should be 0, got ' + app.getModuleStars('kaal'));
        }

        // 2. Switch module to kaal and confirm persistence
        app.switchModule('kaal', false);
        var saved = JSON.parse(localStorage.getItem('cbse5_hindi_active_state') || '{}');
        if (saved.activeModule !== 'kaal') {
            throw new Error('activeModule=kaal was not persisted: ' + JSON.stringify(saved));
        }

        // 3. Progress through all 10 milestones cleanly
        var d = app.getModuleProgressData('kaal');
        d.typesRead = { 0: true, 1: true, 2: true }; // Stars 1, 2
        d.transformExplored = true; // Star 3
        d.mirrorExplored = true;    // Star 4
        d.trapsDiagnosedCount = 2;  // Star 5
        d.sortHighScore = 15;       // Stars 6, 7
        d.quizCorrect = 6;          // Star 8
        d.quizTotalSolved = 10;     // Star 9
        d.challengeHighScore = 8;   // Star 10

        var starsFull = app.evaluateAndAwardStars('kaal', true);
        if (starsFull !== 10) {
            throw new Error('Expected 10/10 Kaal stars at full mastery, got ' + starsFull);
        }

        // 4. Reset stars back to 0 (INV-7)
        app.setModuleStars('kaal', 0);
        if (app.getModuleStars('kaal') !== 0) {
            throw new Error('Kaal star reset to 0 failed');
        }

        // 5. Voice & Conversation hooks
        var kaalItems = window.getConversationItems('kaal');
        if (!Array.isArray(kaalItems) || kaalItems.length < 15) {
            throw new Error('getConversationItems("kaal") expected >= 15 items');
        }
        if (kaalItems[0].lang !== 'hi-IN' || kaalItems[0].type !== 'closed') {
            throw new Error('Invalid Kaal conversation item format: ' + JSON.stringify(kaalItems[0]));
        }

        app.switchModule('kaal', false);
        var vq = window.getVoiceQuestions();
        if (!vq || vq.length !== kaalItems.length || vq[0].id.indexOf('kaal_q_') !== 0) {
            throw new Error('getVoiceQuestions() did not return kaal pool when activeModule === "kaal"');
        }

        // Reset progress before hook check
        app.state.moduleProgress.kaal = {};
        window.onConversationResult({ id: kaalItems[0].id, verdict: 'correct', attempts: 1, hintsUsed: 0 });
        var prog = JSON.parse(localStorage.getItem('cbse5_hindi_module_progress') || '{}');
        if (!prog.kaal || (prog.kaal.quizCorrect || 0) < 1) {
            throw new Error('onConversationResult did not record Kaal quiz progress');
        }

        print('KAAL_RUNTIME_OK');
        """
        res = run_jsc(shared + hi_files, test_script)
        self.assertIn("KAAL_RUNTIME_OK", res.stdout, f"Kaal runtime check failed:\n{res.stdout}\n{res.stderr}")

    def test_kaal_html_curriculum_and_sw_wiring(self):
        """Verify Hindi HTML navigation, workspace, curriculum card, and service worker precache include Kaal."""
        hi_html = (PROJECT_ROOT / 'hindi_vyakaran' / 'index.html').read_text(encoding='utf-8')
        for marker in ['nav-item-kaal', 'kaal-area', 'kaal-workspace', 'data/kaal.js']:
            self.assertIn(marker, hi_html, f'hindi_vyakaran/index.html missing {marker}')

        sw_js = (PROJECT_ROOT / 'sw.js').read_text(encoding='utf-8')
        self.assertIn('./hindi_vyakaran/data/kaal.js', sw_js, 'sw.js must precache ./hindi_vyakaran/data/kaal.js')

        curriculum_js = (PROJECT_ROOT / 'shared' / 'js' / 'curriculum.js').read_text(encoding='utf-8')
        self.assertRegex(curriculum_js, r'[4-9]\s+मुख्य विषय', 'shared/js/curriculum.js should list >= 4 मुख्य विषय for Hindi')
        self.assertIn('काल', curriculum_js, 'shared/js/curriculum.js should mention काल in Hindi description')


if __name__ == '__main__':
    unittest.main()
