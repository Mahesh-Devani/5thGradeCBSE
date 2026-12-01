/**
 * 5th Grade CBSE — Conversation Audio Loop & Patient Endpointing Controller
 * =========================================================================
 * Manages:
 * - Sentence-chunked cancellable TTS Speech Queue with word-boundary highlighting
 * - Thinking filler prompt ("Hmm, let me check that") when AI takes > 2.5s
 * - Patient SpeechRecognition listening loop (handles Chrome onend/no-speech/aborted)
 * - 2-second post-speech silence endpointing & 8-second no-speech gentle prompts (max 2)
 * - Clean half-duplex cancellation on pause, mute, navigation, or visibilitychange
 */

(function(root) {
  'use strict';

  var TIMING = {
    SPEECH_ENDPOINT_SILENCE_MS: 2000,
    EXTRA_PATIENT_ENDPOINT_SILENCE_MS: 3200,
    NO_SPEECH_PROMPT_MS: 8000,
    EXTRA_PATIENT_NO_SPEECH_PROMPT_MS: 12000,
    MAX_NO_SPEECH_PROMPTS: 2,
    THINKING_FILLER_DELAY_MS: 2500,
    RESTART_DEBOUNCE_MS: 120,
    TTS_BASE_RATE: 0.92
  };

  function splitIntoSentences(text) {
    if (!text || typeof text !== 'string') return [];
    var clean = text
      .replace(/<[^>]+>/g, ' ')
      .replace(/_{2,}/g, ' blank ')
      .replace(/&nbsp;/g, ' ')
      .replace(/\s+/g, ' ')
      .trim();
    if (!clean) return [];

    var parts = [];
    var remaining = clean;
    while (remaining.length > 0) {
      var m = remaining.match(/^([\s\S]*?[.!?।])(?:\s+|$)/);
      if (!m) {
        parts.push(remaining.trim());
        break;
      }
      var s = m[1].trim();
      if (s) parts.push(s);
      remaining = remaining.slice(m[0].length);
    }
    return parts;
  }

  function pickVoice(synth, lang) {
    if (!synth || typeof synth.getVoices !== 'function') return null;
    try {
      var voices = synth.getVoices() || [];
      var target = String(lang || 'en-IN').toLowerCase();
      var prefix = target.split('-')[0];
      var exact = voices.find(function(v) { return String(v.lang || '').toLowerCase() === target; });
      if (exact) return exact;
      if (prefix === 'en') {
        var ind = voices.find(function(v) { return /india|indian|rishi|veena|kavya/i.test(v.name || ''); });
        if (ind) return ind;
      }
      return voices.find(function(v) { return String(v.lang || '').toLowerCase().indexOf(prefix) === 0; }) || null;
    } catch (e) {
      return null;
    }
  }

  function createAudioController(deps) {
    deps = deps || {};
    var win = typeof window !== 'undefined' ? window : null;
    var doc = typeof document !== 'undefined' ? document : null;

    var SpeechRecognitionCtor = deps.SpeechRecognition !== undefined
      ? deps.SpeechRecognition
      : (win ? (win.SpeechRecognition || win.webkitSpeechRecognition || null) : null);

    var synth = deps.speechSynthesis !== undefined
      ? deps.speechSynthesis
      : (win && 'speechSynthesis' in win ? win.speechSynthesis : null);

    var UtteranceCtor = deps.SpeechSynthesisUtterance !== undefined
      ? deps.SpeechSynthesisUtterance
      : (win && 'SpeechSynthesisUtterance' in win ? win.SpeechSynthesisUtterance : null);

    var setTimer = deps.setTimeout || (typeof setTimeout === 'function' ? setTimeout : null);
    var clearTimer = deps.clearTimeout || (typeof clearTimeout === 'function' ? clearTimeout : null);

    var speakEpoch = 0;
    var activeRec = null;
    var listenSession = null;
    var lifecycleHooks = [];
    var isSpeakingNow = false;
    var isListeningNow = false;

    function stopSpeaking() {
      speakEpoch++;
      isSpeakingNow = false;
      if (synth && typeof synth.cancel === 'function') {
        try { synth.cancel(); } catch (e) {}
      }
    }

    function speakSentence(sentence, opts, myEpoch) {
      return new Promise(function(resolve) {
        if (!synth || !UtteranceCtor || !sentence || myEpoch !== speakEpoch) {
          resolve(false);
          return;
        }
        try {
          var u = new UtteranceCtor(sentence);
          u.lang = (opts && opts.lang) || 'en-IN';
          u.rate = (opts && opts.rate) ? Math.max(0.65, Math.min(1.5, opts.rate * TIMING.TTS_BASE_RATE)) : TIMING.TTS_BASE_RATE;
          u.pitch = 1.0;

          var v = pickVoice(synth, u.lang);
          if (v) u.voice = v;

          if (opts && typeof opts.onSentenceStart === 'function') {
            try { opts.onSentenceStart(sentence); } catch (e) {}
          }

          u.onboundary = function(ev) {
            if (myEpoch !== speakEpoch) return;
            if (opts && typeof opts.onBoundary === 'function') {
              try {
                opts.onBoundary({
                  text: sentence,
                  charIndex: ev.charIndex || 0,
                  charLength: ev.charLength || 0,
                  name: ev.name || 'word'
                });
              } catch (e) {}
            }
          };

          u.onend = function() { resolve(myEpoch === speakEpoch); };
          u.onerror = function() { resolve(false); };

          synth.speak(u);
        } catch (e) {
          resolve(false);
        }
      });
    }

    async function speak(text, opts) {
      opts = opts || {};
      var sentences = splitIntoSentences(text);
      if (!sentences.length) {
        if (typeof opts.onFinished === 'function') opts.onFinished();
        return false;
      }

      stopSpeaking();
      var myEpoch = speakEpoch;
      isSpeakingNow = true;

      for (var i = 0; i < sentences.length; i++) {
        if (myEpoch !== speakEpoch) break;
        await speakSentence(sentences[i], opts, myEpoch);
      }

      if (myEpoch === speakEpoch) {
        isSpeakingNow = false;
        if (typeof opts.onFinished === 'function') {
          try { opts.onFinished(); } catch (e) {}
        }
        return true;
      }
      return false;
    }

    /**
     * Speak a sentence queue incrementally from streaming tokens without clearing prior queued sentences
     */
    function createIncrementalSpeaker(opts) {
      opts = opts || {};
      stopSpeaking();
      var myEpoch = speakEpoch;
      var chain = Promise.resolve(true);

      return {
        enqueue: function(sentence) {
          if (!sentence || myEpoch !== speakEpoch) return;
          isSpeakingNow = true;
          chain = chain.then(function() {
            if (myEpoch !== speakEpoch) return false;
            return speakSentence(sentence, opts, myEpoch);
          });
        },
        finish: function() {
          return chain.then(function(ok) {
            if (myEpoch === speakEpoch) {
              isSpeakingNow = false;
              if (typeof opts.onFinished === 'function') opts.onFinished();
            }
            return ok;
          });
        }
      };
    }

    /**
     * Run async AI request; if it takes > 2.5s before first reply, speak short filler ONCE per turn.
     */
    async function runWithThinkingFiller(asyncFn, opts) {
      opts = opts || {};
      var fillerSpoken = false;
      var settled = false;
      var fillerText = String((opts.lang || 'en-IN')).indexOf('hi') === 0
        ? 'हम, मुझे देखने दो।'
        : 'Hmm, let me check that.';

      var fillerTimer = null;
      if (setTimer) {
        fillerTimer = setTimer(function() {
          if (!settled && !fillerSpoken) {
            fillerSpoken = true;
            if (typeof opts.onFiller === 'function') {
              try { opts.onFiller(fillerText); } catch (e) {}
            }
            speak(fillerText, { lang: opts.lang || 'en-IN', rate: opts.rate || 1.0 });
          }
        }, opts.fillerDelayMs || TIMING.THINKING_FILLER_DELAY_MS);
      }

      try {
        var result = await asyncFn({
          cancelFiller: function() {
            settled = true;
            if (fillerTimer && clearTimer) clearTimer(fillerTimer);
          }
        });
        settled = true;
        if (fillerTimer && clearTimer) clearTimer(fillerTimer);
        return result;
      } catch (err) {
        settled = true;
        if (fillerTimer && clearTimer) clearTimer(fillerTimer);
        throw err;
      }
    }

    function abortCurrentRecognition() {
      if (activeRec) {
        var rec = activeRec;
        activeRec = null;
        rec.onresult = null;
        rec.onerror = null;
        rec.onend = null;
        try { rec.abort(); } catch (e) {
          try { rec.stop(); } catch (e2) {}
        }
      }
    }

    function stopListening() {
      isListeningNow = false;
      if (listenSession) {
        var sess = listenSession;
        listenSession = null;
        sess.cancelled = true;
        if (sess.endpointTimer && clearTimer) clearTimer(sess.endpointTimer);
        if (sess.noSpeechTimer && clearTimer) clearTimer(sess.noSpeechTimer);
        if (sess.restartTimer && clearTimer) clearTimer(sess.restartTimer);
        abortCurrentRecognition();
        if (sess.resolve) {
          var res = sess.resolve;
          sess.resolve = null;
          res({ transcript: sess.accumulatedTranscript.trim(), isFinal: false, cancelled: true });
        }
      } else {
        abortCurrentRecognition();
      }
    }

    /**
     * Patient STT listener with 2s post-speech endpointing and 8s take-your-time prompts
     */
    function listenWithPatience(opts) {
      opts = opts || {};
      stopListening();
      stopSpeaking();

      if (!SpeechRecognitionCtor) {
        return Promise.resolve({
          transcript: '',
          isFinal: false,
          error: 'speech_recognition_unsupported'
        });
      }

      var isExtraPatient = opts.patience === 'extra';
      var endpointSilenceMs = opts.endpointSilenceMs || (isExtraPatient ? TIMING.EXTRA_PATIENT_ENDPOINT_SILENCE_MS : TIMING.SPEECH_ENDPOINT_SILENCE_MS);
      var noSpeechPromptMs = opts.noSpeechPromptMs || (isExtraPatient ? TIMING.EXTRA_PATIENT_NO_SPEECH_PROMPT_MS : TIMING.NO_SPEECH_PROMPT_MS);
      var maxPrompts = opts.maxNoSpeechPrompts !== undefined ? opts.maxNoSpeechPrompts : TIMING.MAX_NO_SPEECH_PROMPTS;
      var lang = opts.lang || 'en-IN';

      return new Promise(function(resolve) {
        var sess = {
          cancelled: false,
          hasHeardSpeech: false,
          accumulatedTranscript: '',
          interimTranscript: '',
          noSpeechPromptCount: 0,
          speakingPrompt: false,
          endpointTimer: null,
          noSpeechTimer: null,
          restartTimer: null,
          resolve: resolve
        };
        listenSession = sess;
        isListeningNow = true;

        function finalize(payload) {
          if (!listenSession || listenSession !== sess || sess.cancelled) return;
          sess.cancelled = true;
          listenSession = null;
          isListeningNow = false;
          if (sess.endpointTimer && clearTimer) clearTimer(sess.endpointTimer);
          if (sess.noSpeechTimer && clearTimer) clearTimer(sess.noSpeechTimer);
          if (sess.restartTimer && clearTimer) clearTimer(sess.restartTimer);
          abortCurrentRecognition();
          var r = sess.resolve;
          sess.resolve = null;
          if (r) r(payload);
        }

        function resetEndpointTimer() {
          if (sess.endpointTimer && clearTimer) clearTimer(sess.endpointTimer);
          if (setTimer) {
            sess.endpointTimer = setTimer(function() {
              if (sess.cancelled) return;
              var combined = (sess.accumulatedTranscript + ' ' + sess.interimTranscript).replace(/\s+/g, ' ').trim();
              finalize({
                transcript: combined,
                isFinal: true
              });
            }, endpointSilenceMs);
          }
        }

        function scheduleNoSpeechTimer() {
          if (sess.noSpeechTimer && clearTimer) clearTimer(sess.noSpeechTimer);
          if (sess.hasHeardSpeech || sess.cancelled || !setTimer) return;

          sess.noSpeechTimer = setTimer(function() {
            if (sess.cancelled || sess.hasHeardSpeech) return;
            sess.noSpeechPromptCount++;
            if (typeof opts.onPatiencePrompt === 'function') {
              try { opts.onPatiencePrompt(sess.noSpeechPromptCount); } catch (e) {}
            }

            if (sess.noSpeechPromptCount >= maxPrompts) {
              finalize({
                transcript: '',
                isFinal: false,
                error: 'no-speech-limit'
              });
              return;
            }

            // Half-duplex gentle prompt ("Take your time!") then restart STT
            sess.speakingPrompt = true;
            abortCurrentRecognition();
            var promptText = String(lang).indexOf('hi') === 0
              ? 'कोई जल्दी नहीं, आराम से सोचकर बोलो।'
              : 'Take your time! Answer whenever you are ready.';
            speak(promptText, { lang: lang }).then(function() {
              if (sess.cancelled) return;
              sess.speakingPrompt = false;
              scheduleNoSpeechTimer();
              startRecognitionCycle();
            });
          }, noSpeechPromptMs);
        }

        function startRecognitionCycle() {
          if (sess.cancelled || sess.speakingPrompt) return;
          abortCurrentRecognition();

          try {
            var rec = new SpeechRecognitionCtor();
            rec.lang = lang;
            rec.continuous = false;
            rec.interimResults = true;
            rec.maxAlternatives = 3;
            activeRec = rec;

            rec.onresult = function(event) {
              if (sess.cancelled || activeRec !== rec) return;
              sess.hasHeardSpeech = true;
              if (sess.noSpeechTimer && clearTimer) clearTimer(sess.noSpeechTimer);

              var finalPiece = '';
              var interimPiece = '';
              var startIdx = event.resultIndex || 0;
              for (var i = startIdx; i < event.results.length; i++) {
                var txt = (event.results[i][0] && event.results[i][0].transcript) || '';
                if (event.results[i].isFinal) {
                  finalPiece += txt + ' ';
                } else {
                  interimPiece += txt;
                }
              }

              if (finalPiece.trim()) {
                sess.accumulatedTranscript = (sess.accumulatedTranscript + ' ' + finalPiece).replace(/\s+/g, ' ').trim();
                sess.interimTranscript = '';
              } else {
                sess.interimTranscript = interimPiece.trim();
              }

              var liveCombined = (sess.accumulatedTranscript + ' ' + sess.interimTranscript).replace(/\s+/g, ' ').trim();
              if (liveCombined && typeof opts.onInterim === 'function') {
                try { opts.onInterim(liveCombined); } catch (e) {}
              }

              resetEndpointTimer();
            };

            rec.onerror = function(event) {
              if (sess.cancelled || activeRec !== rec) return;
              var err = (event && event.error) || 'unknown_error';
              if (err === 'not-allowed' || err === 'service-not-allowed') {
                finalize({ transcript: '', isFinal: false, error: 'not-allowed' });
                return;
              }
              if (err === 'network') {
                finalize({ transcript: sess.accumulatedTranscript.trim(), isFinal: false, error: 'network' });
                return;
              }
              // For 'no-speech' or 'aborted' from Chrome/Android, auto-restart silently if patience remains
            };

            rec.onend = function() {
              if (sess.cancelled || sess.speakingPrompt || activeRec !== rec) return;
              activeRec = null;
              if (setTimer) {
                sess.restartTimer = setTimer(function() {
                  if (!sess.cancelled && !sess.speakingPrompt) {
                    startRecognitionCycle();
                  }
                }, TIMING.RESTART_DEBOUNCE_MS);
              }
            };

            rec.start();
          } catch (e) {
            finalize({
              transcript: sess.accumulatedTranscript.trim(),
              isFinal: false,
              error: e.message || 'recognition_start_failed'
            });
          }
        }

        scheduleNoSpeechTimer();
        startRecognitionCycle();
      });
    }

    function cleanup() {
      stopListening();
      stopSpeaking();
      if (typeof optsCleanup === 'function') optsCleanup();
    }

    var optsCleanup = null;

    function attachLifecycleGuards(onBackground) {
      detachLifecycleGuards();
      if (!win && !doc) return;

      function handleVisibility() {
        if (doc && doc.hidden) {
          stopListening();
          stopSpeaking();
          if (typeof onBackground === 'function') onBackground('hidden');
        }
      }

      function handlePageHide() {
        stopListening();
        stopSpeaking();
        if (typeof onBackground === 'function') onBackground('pagehide');
      }

      if (doc && typeof doc.addEventListener === 'function') {
        doc.addEventListener('visibilitychange', handleVisibility);
        lifecycleHooks.push({ target: doc, event: 'visibilitychange', fn: handleVisibility });
      }
      if (win && typeof win.addEventListener === 'function') {
        win.addEventListener('pagehide', handlePageHide);
        lifecycleHooks.push({ target: win, event: 'pagehide', fn: handlePageHide });
      }
    }

    function detachLifecycleGuards() {
      for (var i = 0; i < lifecycleHooks.length; i++) {
        var h = lifecycleHooks[i];
        try { h.target.removeEventListener(h.event, h.fn); } catch (e) {}
      }
      lifecycleHooks = [];
    }

    return {
      isSupported: function() { return Boolean(synth && SpeechRecognitionCtor); },
      hasTTS: function() { return Boolean(synth); },
      hasSTT: function() { return Boolean(SpeechRecognitionCtor); },
      isSpeaking: function() { return isSpeakingNow; },
      isListening: function() { return isListeningNow; },
      speak: speak,
      stopSpeaking: stopSpeaking,
      createIncrementalSpeaker: createIncrementalSpeaker,
      runWithThinkingFiller: runWithThinkingFiller,
      listenWithPatience: listenWithPatience,
      // Alias compatible with ConversationEngine STT contract
      startListening: function(opts) { return listenWithPatience(opts); },
      stopListening: stopListening,
      attachLifecycleGuards: attachLifecycleGuards,
      detachLifecycleGuards: detachLifecycleGuards,
      cleanup: cleanup
    };
  }

  var ConversationAudio = {
    TIMING: TIMING,
    splitIntoSentences: splitIntoSentences,
    createAudioController: createAudioController
  };

  root.ConversationAudio = ConversationAudio;
  if (typeof module !== 'undefined' && module.exports) {
    module.exports = ConversationAudio;
  }

})(typeof window !== 'undefined' ? window : globalThis);
