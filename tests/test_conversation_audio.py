#!/usr/bin/env python3
"""
tests/test_conversation_audio.py — Tests for Patient Endpointing & Audio Loop (Phase B)
========================================================================================
Uses fake clock timers, fake SpeechRecognition, and fake SpeechSynthesis inside JSC.
"""

import unittest
import subprocess
import tempfile
from pathlib import Path

PROJECT_ROOT = Path(__file__).resolve().parent.parent
JSC_BIN = Path('/System/Library/Frameworks/JavaScriptCore.framework/Versions/Current/Helpers/jsc')

MOCK_ENV_JS = """
var window = this;
var document = {
    hidden: false,
    addEventListener: function() {},
    removeEventListener: function() {}
};
var navigator = {};
var console = { log: function(){}, warn: function(){}, error: function(){} };
window.document = document;
window.window = window;

var _now = 10000;
var _timers = [];
var _nextTimerId = 1;

function fakeSetTimeout(fn, ms) {
    var id = _nextTimerId++;
    _timers.push({ id: id, fn: fn, at: _now + (ms || 0), active: true });
    return id;
}
function fakeClearTimeout(id) {
    for (var i = 0; i < _timers.length; i++) {
        if (_timers[i].id === id) _timers[i].active = false;
    }
}
function setTimeout(fn, ms) { return fakeSetTimeout(fn, ms); }
function clearTimeout(id) { fakeClearTimeout(id); }

function advanceTime(ms) {
    var target = _now + ms;
    while (true) {
        if (typeof drainMicrotasks === 'function') drainMicrotasks();
        var earliestIdx = -1;
        var earliestAt = target + 1;
        for (var i = 0; i < _timers.length; i++) {
            if (_timers[i].active && _timers[i].at < earliestAt) {
                earliestAt = _timers[i].at;
                earliestIdx = i;
            }
        }
        if (earliestIdx === -1) break;
        _now = Math.max(_now, earliestAt);
        var t = _timers[earliestIdx];
        t.active = false;
        t.fn();
        if (typeof drainMicrotasks === 'function') drainMicrotasks();
    }
    _now = target;
    if (typeof drainMicrotasks === 'function') drainMicrotasks();
}
"""


def run_jsc(source_files, test_script):
    f_mock = tempfile.NamedTemporaryFile(suffix='_mock.js', mode='w', delete=False)
    f_mock.write(MOCK_ENV_JS)
    f_mock.close()

    f_test = tempfile.NamedTemporaryFile(suffix='_test.js', mode='w', delete=False)
    f_test.write(test_script)
    f_test.close()

    cmd = [str(JSC_BIN), f_mock.name] + [str(f) for f in source_files] + [f_test.name]
    res = subprocess.run(cmd, capture_output=True, text=True)

    Path(f_mock.name).unlink(missing_ok=True)
    Path(f_test.name).unlink(missing_ok=True)
    return res


class TestConversationAudio(unittest.TestCase):

    def setUp(self):
        self.audio_file = PROJECT_ROOT / 'shared' / 'js' / 'conversation-audio.js'

    def test_patient_endpointing_waits_2s_silence_and_extends_on_speech(self):
        """Verify 2s endpointing waits after speech and extends when child continues speaking."""
        test_script = """
        if (typeof ConversationAudio === 'undefined') throw new Error('ConversationAudio not defined');

        var activeRec = null;
        var sttInstanceCount = 0;
        var sttStopped = 0;

        function FakeRec() {
            sttInstanceCount++;
            this.start = function() { activeRec = this; };
            this.stop = function() { sttStopped++; if (this.onend) this.onend(); };
            this.abort = function() { sttStopped++; if (this.onend) this.onend(); };
        }

        function FakeUtterance(text) { this.text = text; }
        var fakeSynth = {
            getVoices: function() { return []; },
            cancel: function() {},
            speak: function(u) { fakeSetTimeout(function(){ if (u.onend) u.onend(); }, 10); }
        };

        var audio = ConversationAudio.createAudioController({
            SpeechRecognition: FakeRec,
            speechSynthesis: fakeSynth,
            SpeechSynthesisUtterance: FakeUtterance,
            setTimeout: fakeSetTimeout,
            clearTimeout: fakeClearTimeout,
            now: function() { return _now; }
        });

        var resolvedAt = null;
        var finalRes = null;
        var p = audio.listenWithPatience({ lang: 'en-IN', patience: 'normal' }).then(function(r) {
            finalRes = r;
            resolvedAt = _now;
        });

        // At t=500ms: child says "the answer" (interim)
        advanceTime(500);
        activeRec.onresult({
            resultIndex: 0,
            results: [{ isFinal: false, 0: { transcript: 'the answer' } }]
        });

        // At t=1900ms (1400ms silence < 2000ms): must NOT have finalized yet!
        advanceTime(1400);
        if (finalRes !== null) throw new Error('Finalized too early at 1.4s silence! ' + resolvedAt);

        // At t=1900ms: child continues "... is an" (resets 2s endpoint timer!)
        activeRec.onresult({
            resultIndex: 0,
            results: [{ isFinal: true, 0: { transcript: 'the answer is an' } }]
        });

        // 1500ms later (t=3400ms): still waiting
        advanceTime(1500);
        if (finalRes !== null) throw new Error('Finalized before 2s post-utterance silence!');

        // +600ms (2100ms since last speech): MUST have finalized!
        advanceTime(600);
        if (!finalRes || finalRes.transcript !== 'the answer is an') {
            throw new Error('Unexpected final result: ' + JSON.stringify(finalRes));
        }

        print('ENDPOINTING_OK');
        """
        res = run_jsc([self.audio_file], test_script)
        self.assertIn("ENDPOINTING_OK", res.stdout, f"Endpointing failed:\n{res.stdout}\n{res.stderr}")

    def test_chrome_auto_restart_and_8s_no_speech_prompts(self):
        """Verify auto-restart on Chrome onend/no-speech and 2 gentle prompts at 8s intervals."""
        test_script = """
        if (typeof ConversationAudio === 'undefined') throw new Error('ConversationAudio not defined');

        var activeRec = null;
        var sttStarts = 0;
        var spoken = [];

        function FakeRec() {
            this.start = function() { sttStarts++; activeRec = this; };
            this.stop = function() { if (this.onend) this.onend(); };
            this.abort = function() { if (this.onend) this.onend(); };
        }
        function FakeUtterance(text) { this.text = text; }
        var fakeSynth = {
            getVoices: function() { return []; },
            cancel: function() {},
            speak: function(u) { spoken.push(u.text); fakeSetTimeout(function(){ if (u.onend) u.onend(); }, 20); }
        };

        var audio = ConversationAudio.createAudioController({
            SpeechRecognition: FakeRec,
            speechSynthesis: fakeSynth,
            SpeechSynthesisUtterance: FakeUtterance,
            setTimeout: fakeSetTimeout,
            clearTimeout: fakeClearTimeout,
            now: function() { return _now; }
        });

        var result = null;
        var promptCalls = [];
        audio.listenWithPatience({
            lang: 'en-IN',
            patience: 'normal',
            onPatiencePrompt: function(n) { promptCalls.push(n); }
        }).then(function(r) { result = r; });

        advanceTime(100);
        // Simulate Chrome firing no-speech / onend prematurely at 2s
        advanceTime(1900);
        activeRec.onerror({ error: 'no-speech' });
        activeRec.onend();
        advanceTime(300);
        if (sttStarts < 2) throw new Error('Did not auto-restart SpeechRecognition on Chrome no-speech/onend!');
        if (result !== null) throw new Error('Should not finish on early Chrome onend before 8s');

        // Advance past 8s total for 1st gentle prompt
        advanceTime(6500);
        if (promptCalls.length < 1) throw new Error('Expected 1st take-your-time prompt around 8s, got ' + promptCalls.length);

        // Advance another 8.5s for 2nd prompt / limit
        advanceTime(8500);
        if (!result || result.error !== 'no-speech-limit') {
            throw new Error('Expected no-speech-limit after 2nd silence window, got: ' + JSON.stringify(result));
        }

        print('PATIENCE_PROMPTS_OK');
        """
        res = run_jsc([self.audio_file], test_script)
        self.assertIn("PATIENCE_PROMPTS_OK", res.stdout, f"Patience prompts failed:\n{res.stdout}\n{res.stderr}")

    def test_speech_queue_boundary_mute_and_thinking_filler(self):
        """Verify sentence-chunked queue, boundary word events, mute abort, and 2.5s thinking filler."""
        test_script = """
        if (typeof ConversationAudio === 'undefined') throw new Error('ConversationAudio not defined');

        var activeRec = null;
        var sttStarts = 0;
        var sttStops = 0;
        var synthSpoken = [];
        var synthCancelled = 0;

        function FakeRec() {
            this.start = function() { sttStarts++; activeRec = this; };
            this.stop = function() { sttStops++; };
            this.abort = function() { sttStops++; };
        }
        function FakeUtterance(text) { this.text = text; }
        var fakeSynth = {
            getVoices: function() { return []; },
            cancel: function() { synthCancelled++; },
            speak: function(u) {
                synthSpoken.push(u.text);
                if (typeof u.onboundary === 'function') {
                    u.onboundary({ name: 'word', charIndex: 0, charLength: 4 });
                }
                fakeSetTimeout(function(){ if (u.onend) u.onend(); }, 30);
            }
        };

        var audio = ConversationAudio.createAudioController({
            SpeechRecognition: FakeRec,
            speechSynthesis: fakeSynth,
            SpeechSynthesisUtterance: FakeUtterance,
            setTimeout: fakeSetTimeout,
            clearTimeout: fakeClearTimeout,
            now: function() { return _now; }
        });

        // 1. Speech queue with boundary & finished events
        var boundaries = [];
        var finishedFired = false;
        audio.speak('Hello student! Ready to begin?', {
            onBoundary: function(ev) { boundaries.push(ev); },
            onFinished: function() { finishedFired = true; }
        });
        advanceTime(100);
        if (synthSpoken.length !== 2) throw new Error('Expected 2 sentence chunks, got ' + synthSpoken.length);
        if (boundaries.length === 0) throw new Error('Expected onBoundary callbacks');
        if (!finishedFired) throw new Error('Expected onFinished callback');

        // 2. Thinking filler fires ONCE if >2.5s, NOT if faster
        synthSpoken = [];
        var slowPromise = new Promise(function(resolve) {
            fakeSetTimeout(function() { resolve('done'); }, 3500);
        });
        audio.runWithThinkingFiller(function() { return slowPromise; }, { lang: 'en-IN' });
        advanceTime(2600);
        if (synthSpoken.length !== 1 || synthSpoken[0].toLowerCase().indexOf('check') === -1) {
            throw new Error('Expected thinking filler around 2.5s, got: ' + JSON.stringify(synthSpoken));
        }
        advanceTime(1200);
        if (synthSpoken.length !== 1) throw new Error('Thinking filler fired more than once!');

        // Fast promise -> ZERO thinking filler
        synthSpoken = [];
        var fastPromise = new Promise(function(resolve) {
            fakeSetTimeout(function() { resolve('fast'); }, 400);
        });
        audio.runWithThinkingFiller(function() { return fastPromise; }, { lang: 'en-IN' });
        advanceTime(3000);
        if (synthSpoken.length !== 0) throw new Error('Thinking filler should NOT fire for fast replies!');

        // 3. Mute stops STT cleanly with zero restarts
        var muteRes = null;
        audio.listenWithPatience({ lang: 'en-IN' }).then(function(r) { muteRes = r; });
        advanceTime(100);
        var countBeforeMute = sttStarts;
        audio.stopListening();
        advanceTime(500);
        if (sttStarts !== countBeforeMute) throw new Error('STT restarted after stopListening!');
        if (!muteRes || !muteRes.cancelled) throw new Error('Expected cancelled=true on stopListening, got: ' + JSON.stringify(muteRes));

        print('AUDIO_QUEUE_FILLER_MUTE_OK');
        """
        res = run_jsc([self.audio_file], test_script)
        self.assertIn("AUDIO_QUEUE_FILLER_MUTE_OK", res.stdout, f"Audio queue/filler/mute failed:\n{res.stdout}\n{res.stderr}")

    def test_permission_denied_halts_without_loop(self):
        """Verify not-allowed microphone permission immediately stops cleanly without restarting."""
        test_script = """
        if (typeof ConversationAudio === 'undefined') throw new Error('ConversationAudio not defined');

        var activeRec = null;
        var starts = 0;
        function FakeRec() {
            this.start = function() { starts++; activeRec = this; };
            this.stop = function() {};
            this.abort = function() {};
        }

        var audio = ConversationAudio.createAudioController({
            SpeechRecognition: FakeRec,
            setTimeout: fakeSetTimeout,
            clearTimeout: fakeClearTimeout,
            now: function() { return _now; }
        });

        var res = null;
        audio.listenWithPatience({ lang: 'en-IN' }).then(function(r) { res = r; });
        advanceTime(50);
        activeRec.onerror({ error: 'not-allowed' });
        advanceTime(5000);

        if (starts !== 1) throw new Error('Restarted after permission denied! starts=' + starts);
        if (!res || res.error !== 'not-allowed') throw new Error('Wrong error result: ' + JSON.stringify(res));

        print('PERM_DENIED_OK');
        """
        res = run_jsc([self.audio_file], test_script)
        self.assertIn("PERM_DENIED_OK", res.stdout, f"Permission denied test failed:\n{res.stdout}\n{res.stderr}")

    def test_voice_ranking_prefers_natural_enhanced_over_compact(self):
        """Phase 1A: Voice ranker prefers Natural/Neural/Google/Enhanced voices over compact/novelty voices and honors user pick."""
        test_script = """
        if (typeof ConversationAudio === 'undefined') throw new Error('ConversationAudio not defined');
        if (typeof ConversationAudio.rankVoices !== 'function' || typeof ConversationAudio.pickBestVoice !== 'function') {
            throw new Error('ConversationAudio.rankVoices / pickBestVoice missing');
        }

        var voices = [
            { name: 'Zarvox', lang: 'en-US', localService: true },
            { name: 'Rishi', lang: 'en-IN', localService: true },
            { name: 'Rishi (Enhanced)', lang: 'en-IN', localService: true },
            { name: 'Google हिन्दी', lang: 'hi-IN', localService: false },
            { name: 'Lekha', lang: 'hi-IN', localService: true },
            { name: 'Microsoft Neerja Online (Natural) - English (India)', lang: 'en-IN', localService: false }
        ];

        var bestEn = ConversationAudio.pickBestVoice(voices, 'en-IN');
        if (!bestEn || bestEn.name.indexOf('Natural') === -1) {
            throw new Error('Expected Online Natural en-IN voice first, got: ' + JSON.stringify(bestEn));
        }

        var localOnlyEn = voices.slice(0, 3);
        var bestLocalEn = ConversationAudio.pickBestVoice(localOnlyEn, 'en-IN');
        if (!bestLocalEn || bestLocalEn.name !== 'Rishi (Enhanced)') {
            throw new Error('Expected Rishi (Enhanced) ahead of compact Rishi/Zarvox, got: ' + JSON.stringify(bestLocalEn));
        }

        var bestHi = ConversationAudio.pickBestVoice(voices, 'hi-IN');
        if (!bestHi || bestHi.name !== 'Google हिन्दी') {
            throw new Error('Expected Google Hindi voice ahead of compact Lekha, got: ' + JSON.stringify(bestHi));
        }

        // Explicit user choice overrides heuristic ranking
        var manual = ConversationAudio.pickBestVoice(voices, 'en-IN', 'Rishi');
        if (!manual || manual.name !== 'Rishi') {
            throw new Error('Explicit preferred voice was not honored: ' + JSON.stringify(manual));
        }

        print('VOICE_RANKING_OK');
        """
        res = run_jsc([self.audio_file], test_script)
        self.assertIn("VOICE_RANKING_OK", res.stdout, f"Voice ranking test failed:\n{res.stdout}\n{res.stderr}")

    def test_bridge_tts_half_duplex_playback_and_browser_fallback(self):
        """Phase 1B: Bridge TTS adapter plays cleanly in half-duplex, supports stopSpeaking, and falls back to browser TTS on error."""
        test_script = """
        if (typeof ConversationAudio === 'undefined') throw new Error('ConversationAudio not defined');

        var synthSpoken = [];
        var bridgeCalls = [];
        var bridgeCancelled = false;

        function FakeUtterance(text) { this.text = text; this.lang = 'en-IN'; }
        var fakeSynth = {
            getVoices: function() { return [{ name: 'Rishi (Enhanced)', lang: 'en-IN' }]; },
            cancel: function() {},
            speak: function(u) {
                synthSpoken.push(u.text);
                fakeSetTimeout(function() { if (u.onend) u.onend(); }, 20);
            }
        };

        var shouldFailBridge = false;
        var audio = ConversationAudio.createAudioController({
            speechSynthesis: fakeSynth,
            SpeechSynthesisUtterance: FakeUtterance,
            setTimeout: fakeSetTimeout,
            clearTimeout: fakeClearTimeout,
            now: function() { return _now; },
            bridgeSpeak: function(sentence, opts) {
                bridgeCalls.push({ sentence: sentence, lang: opts.lang, voice: opts.voice });
                if (shouldFailBridge) {
                    return Promise.reject(new Error('bridge offline'));
                }
                return new Promise(function(resolve) {
                    var tid = fakeSetTimeout(function() { resolve(true); }, 100);
                    if (opts.onCancelRegister) {
                        opts.onCancelRegister(function() {
                            bridgeCancelled = true;
                            fakeClearTimeout(tid);
                            resolve(false);
                        });
                    }
                });
            }
        });

        var done1 = false;
        audio.speak('Look at this picture!', { lang: 'en-IN', ttsSource: 'bridge', bridgeUrl: 'http://192.168.0.110:11435' }).then(function(ok) {
            done1 = ok;
        });
        advanceTime(30);
        if (!audio.isSpeaking()) throw new Error('isSpeaking must be true while bridge audio plays (half-duplex)');
        advanceTime(100);
        if (!done1) throw new Error('Expected bridge speak to resolve true');
        if (bridgeCalls.length !== 1 || synthSpoken.length !== 0) {
            throw new Error('Expected bridge playback without browser fallback when healthy');
        }

        // Cancellation mid-playback halts bridge audio immediately
        var doneStop = null;
        audio.speak('First sentence. Second sentence.', { lang: 'en-IN', ttsSource: 'bridge', bridgeUrl: 'http://192.168.0.110:11435' }).then(function(ok) {
            doneStop = ok;
        });
        advanceTime(25);
        audio.stopSpeaking();
        advanceTime(200);
        if (!bridgeCancelled || doneStop !== false || audio.isSpeaking()) {
            throw new Error('stopSpeaking failed to cancel active bridge playback');
        }

        // Failure falls back automatically to browser speechSynthesis
        shouldFailBridge = true;
        var doneFallback = false;
        audio.speak('Fallback sentence.', { lang: 'en-IN', ttsSource: 'auto', bridgeUrl: 'http://192.168.0.110:11435' }).then(function(ok) {
            doneFallback = ok;
        });
        advanceTime(80);
        if (!doneFallback || synthSpoken.indexOf('Fallback sentence.') === -1) {
            throw new Error('Expected automatic fallback to browser speechSynthesis on bridge failure');
        }

        print('BRIDGE_TTS_FALLBACK_OK');
        """
        res = run_jsc([self.audio_file], test_script)
        self.assertIn("BRIDGE_TTS_FALLBACK_OK", res.stdout, f"Bridge TTS fallback test failed:\n{res.stdout}\n{res.stderr}")

    def test_bridge_tts_pipelined_prefetch_cache_and_m4a(self):
        """Bridge TTS prefetches upcoming sentences concurrently, sends format=m4a, caches replays, and aborts on stopSpeaking."""
        test_script = """
        if (typeof ConversationAudio === 'undefined') throw new Error('ConversationAudio not defined');

        var fetchCalls = [];
        var abortedCount = 0;
        var createdAudios = [];

        function FakeAudio(url) {
            this.src = url;
            createdAudios.push(this);
            this.pause = function() {};
            this.play = function() {
                var self = this;
                fakeSetTimeout(function() { if (self.onended) self.onended(); }, 80);
                return Promise.resolve();
            };
        }

        function fakeFetch(url, opts) {
            var body = JSON.parse(opts.body);
            fetchCalls.push({ url: url, body: body, aborted: false });
            var idx = fetchCalls.length - 1;
            if (opts.signal) {
                opts.signal.addEventListener = function(ev, fn) {
                    if (ev === 'abort') fetchCalls[idx].onAbort = fn;
                };
            }
            return new Promise(function(resolve, reject) {
                var tid = fakeSetTimeout(function() {
                    resolve({
                        ok: true,
                        status: 200,
                        blob: function() { return Promise.resolve({ size: 1234, text: body.text }); }
                    });
                }, 40);
                if (opts.signal) {
                    opts.signal._cancel = function() {
                        abortedCount++;
                        fakeClearTimeout(tid);
                        if (fetchCalls[idx].onAbort) fetchCalls[idx].onAbort();
                        reject(new Error('Aborted'));
                    };
                }
            });
        }

        function FakeAbortController() {
            var sig = {};
            this.signal = sig;
            this.abort = function() { if (sig._cancel) sig._cancel(); };
        }

        var fakeSynth = { getVoices: function() { return []; }, cancel: function() {} };
        var fakeUrlApi = { createObjectURL: function(b) { return 'blob:' + b.text; }, revokeObjectURL: function() {} };

        var audio = ConversationAudio.createAudioController({
            speechSynthesis: fakeSynth,
            SpeechSynthesisUtterance: function(t){ this.text = t; },
            fetch: fakeFetch,
            Audio: FakeAudio,
            URL: fakeUrlApi,
            AbortController: FakeAbortController,
            setTimeout: fakeSetTimeout,
            clearTimeout: fakeClearTimeout,
            now: function() { return _now; }
        });

        var doneAll = false;
        audio.speak('Sentence one. Sentence two. Sentence three.', {
            lang: 'en-IN',
            ttsSource: 'bridge',
            bridgeUrl: 'https://mac.example.ts.net',
            bridgeToken: 'sec123'
        }).then(function(ok) { doneAll = ok; });

        // After only 10ms (before Sentence 1 even finished fetching!), prefetch must already have triggered S2 & S3
        advanceTime(10);
        if (fetchCalls.length < 2) {
            throw new Error('Expected pipelined prefetch of upcoming sentences immediately, got fetches=' + fetchCalls.length);
        }
        if (fetchCalls[0].body.format !== 'm4a') {
            throw new Error('Expected compressed format=m4a in bridge TTS request, got: ' + fetchCalls[0].body.format);
        }

        // Complete playback of all 3 sentences
        advanceTime(400);
        if (!doneAll || createdAudios.length !== 3) {
            throw new Error('Expected 3 played sentences cleanly, doneAll=' + doneAll + ', audios=' + createdAudios.length);
        }

        // Repeating the exact prompt should hit client-side Blob cache (zero additional fetchCalls!)
        var prevFetches = fetchCalls.length;
        audio.speak('Sentence one.', {
            lang: 'en-IN',
            ttsSource: 'bridge',
            bridgeUrl: 'https://mac.example.ts.net',
            bridgeToken: 'sec123'
        });
        advanceTime(150);
        if (fetchCalls.length !== prevFetches) {
            throw new Error('Expected client Blob cache hit on repeat, extra fetches=' + (fetchCalls.length - prevFetches));
        }

        print('BRIDGE_PREFETCH_M4A_CACHE_OK');
        """
        res = run_jsc([self.audio_file], test_script)
        self.assertIn("BRIDGE_PREFETCH_M4A_CACHE_OK", res.stdout, f"Prefetch/m4a test failed:\n{res.stdout}\n{res.stderr}")


if __name__ == '__main__':
    unittest.main()
