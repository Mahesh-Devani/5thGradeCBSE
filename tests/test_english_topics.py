#!/usr/bin/env python3
"""
tests/test_english_topics.py — Regression & Schema Tests for English Grammar Topics
====================================================================================
Verifies the 11 English Grammar topics (including Interrogative Pronouns, Order of
Adjectives, Plural Possessives, and Modal Verbs), their 10-star milestones,
Class 5 UI/curriculum star totals, and Voice/Conversation hook compatibility.
"""

import unittest
import subprocess
import tempfile
from pathlib import Path

PROJECT_ROOT = Path(__file__).resolve().parent.parent
JSC_BIN = Path('/System/Library/Frameworks/JavaScriptCore.framework/Versions/Current/Helpers/jsc')

NEW_TOPIC_IDS = [
    'interrogativePronouns',
    'orderOfAdjectives',
    'pluralPossessives',
    'modalVerbs',
]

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


class TestEnglishGrammarTopics(unittest.TestCase):

    @classmethod
    def setUpClass(cls):
        if not JSC_BIN.exists():
            raise unittest.SkipTest("WebKit JSC not available on this platform")

    def test_new_topics_schema_and_pedagogy(self):
        """Verify all 4 new Class 5 grammar topics follow the full TOPIC_DATA schema."""
        source_files = [
            PROJECT_ROOT / 'english_grammer' / 'data' / 'topics.js',
            PROJECT_ROOT / 'english_grammer' / 'data' / 'milestones.js',
        ]
        test_script = """
        var ids = Object.keys(TOPIC_DATA);
        if (ids.length !== 11) {
            throw new Error('Expected 11 topics total in TOPIC_DATA, got ' + ids.length + ': ' + ids.join(', '));
        }

        var required = ['interrogativePronouns', 'orderOfAdjectives', 'pluralPossessives', 'modalVerbs'];
        required.forEach(function(tid) {
            var t = TOPIC_DATA[tid];
            if (!t) throw new Error('Missing topic: ' + tid);
            if (t.id !== tid) throw new Error('Mismatched topic.id for ' + tid);
            if (!t.title || !t.subtitle || !t.icon || !t.color) {
                throw new Error('Missing metadata fields for ' + tid);
            }
            if (t.targetStars !== 10) {
                throw new Error('targetStars must be 10 for ' + tid);
            }
            if (!Array.isArray(t.examTraps) || t.examTraps.length < 3) {
                throw new Error('Need >= 3 examTraps for ' + tid);
            }
            t.examTraps.forEach(function(tr, i) {
                if (!tr.trap || !tr.truth) throw new Error(tid + ' examTrap ' + i + ' missing trap or truth');
            });
            if (!t.lesson || !t.lesson.intro || !Array.isArray(t.lesson.sections) || t.lesson.sections.length < 4) {
                throw new Error('Need >= 4 lesson sections for ' + tid);
            }
            t.lesson.sections.forEach(function(sec, i) {
                if (!sec.title || !sec.content || !Array.isArray(sec.examples) || sec.examples.length < 2 || !sec.think) {
                    throw new Error(tid + ' section ' + i + ' incomplete');
                }
            });
            if (!Array.isArray(t.exercises) || t.exercises.length < 10) {
                throw new Error('Need >= 10 exercises for ' + tid);
            }
            var hasMcq = false, hasFill = false;
            t.exercises.forEach(function(ex, i) {
                if (ex.type === 'mcq') hasMcq = true;
                if (ex.type === 'fill') hasFill = true;
                if (!ex.question || !Array.isArray(ex.options) || ex.options.length !== 4) {
                    throw new Error(tid + ' exercise ' + i + ' must have 4 options');
                }
                if (typeof ex.correct !== 'number' || ex.correct < 0 || ex.correct > 3) {
                    throw new Error(tid + ' exercise ' + i + ' invalid correct index: ' + ex.correct);
                }
                if (!ex.explanation || ex.explanation.length < 25) {
                    throw new Error(tid + ' exercise ' + i + ' explanation too short');
                }
                var uniqueOpts = {};
                ex.options.forEach(function(opt) { uniqueOpts[String(opt).trim().toLowerCase()] = true; });
                if (Object.keys(uniqueOpts).length !== 4) {
                    throw new Error(tid + ' exercise ' + i + ' has duplicate options');
                }
            });
            if (!hasMcq || !hasFill) {
                throw new Error(tid + ' must include both mcq and fill exercises');
            }

            // Check milestones
            var ms = TOPIC_MILESTONES[tid];
            if (!Array.isArray(ms) || ms.length !== 10) {
                throw new Error(tid + ' must have exactly 10 milestones, got ' + (ms && ms.length));
            }
        });

        print('ENGLISH_TOPICS_SCHEMA_OK');
        """
        res = run_jsc(source_files, test_script)
        self.assertIn("ENGLISH_TOPICS_SCHEMA_OK", res.stdout, f"Schema test failed:\n{res.stdout}\n{res.stderr}")

    def test_new_topics_milestones_and_voice_hooks(self):
        """Verify 0->10 star progression, reset, and getConversationItems for all 4 new topics."""
        source_files = [
            PROJECT_ROOT / 'shared' / 'js' / 'grader.js',
            PROJECT_ROOT / 'shared' / 'js' / 'llm-providers.js',
            PROJECT_ROOT / 'shared' / 'js' / 'conversation.js',
            PROJECT_ROOT / 'english_grammer' / 'data' / 'topics.js',
            PROJECT_ROOT / 'english_grammer' / 'data' / 'milestones.js',
            PROJECT_ROOT / 'english_grammer' / 'app.js',
        ]
        test_script = """
        var newIds = ['interrogativePronouns', 'orderOfAdjectives', 'pluralPossessives', 'modalVerbs'];

        newIds.forEach(function(tid) {
            state.topicProgress[tid] = { sectionsRead: {}, trapsDiagnosed: {}, challengeHighScore: 0 };
            state.answeredExercises[tid] = {};

            if (evaluateAndAwardStars(tid) !== 0) {
                throw new Error(tid + ' initial stars should be 0');
            }

            // Complete sections 0..3
            state.topicProgress[tid].sectionsRead = { 0: true, 1: true, 2: true, 3: true };
            // Diagnose 2+ traps
            state.topicProgress[tid].trapsDiagnosed = { 0: true, 1: true };

            var starsLearn = evaluateAndAwardStars(tid);
            if (starsLearn < 3) {
                throw new Error(tid + ' after learn + traps expected >= 3 stars, got ' + starsLearn);
            }

            // Solve all exercises cleanly via conversation / practice hook
            var items = getConversationItems(tid);
            if (!Array.isArray(items) || items.length < 10) {
                throw new Error(tid + ' getConversationItems returned < 10 items');
            }
            var hasChoiceFlag = items.some(function(it) { return it.requiresOptions === true; });
            var hasFillFlag = items.some(function(it) { return it.requiresOptions === false; });
            if (!hasChoiceFlag || !hasFillFlag) {
                throw new Error(tid + ' expected mix of requiresOptions true and false');
            }

            items.forEach(function(it) {
                state.currentTopic = tid;
                onConversationResult({ id: it.id, verdict: 'correct', attempts: 1, hintsUsed: 0 });
            });

            var starsPractice = evaluateAndAwardStars(tid);
            if (starsPractice < 9) {
                throw new Error(tid + ' after all practice + learn expected >= 9 stars, got ' + starsPractice);
            }

            // Challenge high score >= 7 unlocks the 10th star
            state.topicProgress[tid].challengeHighScore = 8;
            var starsFull = evaluateAndAwardStars(tid);
            if (starsFull !== 10) {
                throw new Error(tid + ' full mastery should reach 10 stars, got ' + starsFull);
            }

            // Reset progress cleanly
            setStars(tid, 0);
            if (getStars(tid) !== 0) {
                throw new Error(tid + ' reset stars failed to return to 0');
            }
        });

        // Also confirm getVoiceQuestions works when active topic is a new topic
        state.currentTopic = 'modalVerbs';
        var vq = getVoiceQuestions();
        if (!Array.isArray(vq) || vq.length < 10) {
            throw new Error('getVoiceQuestions failed for modalVerbs');
        }

        print('ENGLISH_NEW_TOPICS_FLOW_OK');
        """
        res = run_jsc(source_files, test_script)
        self.assertIn("ENGLISH_NEW_TOPICS_FLOW_OK", res.stdout, f"Flow test failed:\n{res.stdout}\n{res.stderr}")

    def test_english_ui_and_curriculum_counts(self):
        """Verify UI total star label and hub curriculum reflect 11 topics / 110 stars."""
        eg_html = (PROJECT_ROOT / 'english_grammer' / 'index.html').read_text(encoding='utf-8')
        self.assertIn('0 / 110 Stars Earned', eg_html, 'english_grammer/index.html progress label should be 0 / 110 Stars Earned')

        curriculum_js = (PROJECT_ROOT / 'shared' / 'js' / 'curriculum.js').read_text(encoding='utf-8')
        self.assertIn('✅ 11 Topics', curriculum_js, 'shared/js/curriculum.js should list ✅ 11 Topics for English Grammar')


if __name__ == '__main__':
    unittest.main()
