/**
 * 5th Grade CBSE — Shared Classic Voice Q&A Dock
 * ==============================================
 * Reusable UI + Grading controller for Practice Voice Mode across subjects.
 * Eliminates duplicating mic/transcript/check/TTS wiring in every mini-app.
 */
(function(root) {
  'use strict';

  function escapeHtml(str) {
    if (!str) return '';
    return String(str)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;')
      .replace(/'/g, '&#39;');
  }

  function speakPrompt(text, lang) {
    if (!root.VoiceIO || typeof root.VoiceIO.speak !== 'function' || !text) return Promise.resolve(false);
    const clean = String(text).replace(/_{2,}/g, ' blank ').replace(/<[^>]+>/g, ' ').replace(/\s+/g, ' ').trim();
    return root.VoiceIO.speak(clean, lang || 'en-IN');
  }

  function renderToggleBarHtml(opts) {
    opts = opts || {};
    const voiceActive = Boolean(opts.voiceMode);
    const isHi = String(opts.lang || 'en-IN').indexOf('hi') === 0;
    return (
      '<div class="voice-mode-toggle-bar">' +
        '<button type="button" class="voice-toggle-btn ' + (voiceActive ? 'active' : '') + '" id="btn-toggle-voice-mode" title="Toggle Classic Voice Q&amp;A">' +
          '<span>' + (voiceActive ? (isHi ? '🎙️ आवाज़ अभ्यास सक्रिय' : '🎙️ Classic Voice Active') : (isHi ? '🎙️ आवाज़ अभ्यास' : '🎙️ Classic Voice')) + '</span>' +
          '<span class="voice-toggle-pill">' + (voiceActive ? 'ON' : 'OFF') + '</span>' +
        '</button>' +
        '<button type="button" class="voice-toggle-btn conv-launch-btn" id="btn-launch-conversation" title="Open hands-free live AI tutor">' +
          '<span>' + (isHi ? '💬 लाइव बातचीत' : '💬 Conversation') + '</span>' +
          '<span class="voice-toggle-pill">LIVE</span>' +
        '</button>' +
      '</div>'
    );
  }

  function renderDockHtml(opts) {
    if (!opts || !opts.voiceMode) return '';
    const isSupported = Boolean(root.VoiceIO && root.VoiceIO.isSupported());
    const isHi = String(opts.lang || 'en-IN').indexOf('hi') === 0;
    if (!isSupported) {
      return (
        '<div class="voice-unsupported-notice">' +
          (isHi
            ? '🎙️ <strong>वॉइस नोट:</strong> इस ब्राउज़र में स्पीच रिकग्निशन उपलब्ध नहीं है। आप नीचे बटन या टाइपिंग से अभ्यास जारी रख सकते हैं!'
            : '🎙️ <strong>Voice Recognition Note:</strong> Speech recognition is unavailable in this browser. Use the standard buttons below!') +
        '</div>'
      );
    }

    const transcript = opts.transcript || '';
    const isAnswered = Boolean(opts.isAnswered);
    const feedback = opts.feedback || '';
    const feedbackType = opts.feedbackType || 'info';

    return (
      '<div class="voice-qa-card" id="voice-qa-card">' +
        '<div class="voice-prompt-action">' +
          '<button type="button" class="btn-speak-question" id="btn-repeat-question">' +
            (isHi ? '🔊 प्रश्न सुनें / दोहराएँ' : '🔊 Listen / Repeat Question') +
          '</button>' +
        '</div>' +
        '<div class="voice-mic-container">' +
          '<button type="button" class="voice-mic-btn" id="voice-mic-btn" aria-label="Record spoken answer" ' + (isAnswered ? 'disabled' : '') + '>🎤</button>' +
          '<div class="voice-status-label" id="voice-status-label">' +
            (isHi ? 'माइक दबाकर अपना उत्तर बोलें' : 'Tap mic to speak your answer') +
          '</div>' +
        '</div>' +
        '<div class="voice-transcript-wrapper">' +
          '<label for="voice-transcript-input">' + (isHi ? 'सुना गया उत्तर:' : 'Heard Answer:') + '</label>' +
          '<input type="text" id="voice-transcript-input" class="voice-transcript-input" value="' + escapeHtml(transcript) + '" placeholder="' + (isHi ? 'आपका बोला गया उत्तर यहाँ दिखेगा...' : 'Your spoken answer will appear here...') + '" ' + (isAnswered ? 'disabled' : '') + ' />' +
          '<small>' + (isHi ? '💡 यदि कोई शब्द गलत सुना गया हो तो बॉक्स पर टैप करके सुधारें' : '💡 Tap box to edit if any word was misheard') + '</small>' +
        '</div>' +
        (!isAnswered ? (
          '<div class="voice-actions-row">' +
            '<button type="button" class="btn btn-primary" id="btn-check-voice">' + (isHi ? '✅ उत्तर जाँचें' : '✅ Check Answer') + '</button>' +
            '<button type="button" class="btn btn-secondary" id="btn-retry-voice">' + (isHi ? '🎤 फिर से बोलें' : '🎤 Speak Again') + '</button>' +
            '<button type="button" class="btn btn-ghost" id="btn-skip-voice">' + (isHi ? '⏭️ छोड़ें' : '⏭️ Skip') + '</button>' +
          '</div>'
        ) : '') +
        (feedback ? '<div class="voice-feedback-banner ' + escapeHtml(feedbackType) + '" id="voice-feedback-banner">' + escapeHtml(feedback) + '</div>' : '') +
      '</div>'
    );
  }

  /**
   * Mount toggle bar + Classic Voice dock and wire interactive handlers
   */
  function mount(containerEl, opts) {
    if (!containerEl || typeof document === 'undefined') return;
    opts = opts || {};
    var lang = opts.lang || 'en-IN';
    var q = opts.question || null;

    containerEl.innerHTML = renderToggleBarHtml(opts) + renderDockHtml(opts);

    var toggleBtn = containerEl.querySelector('#btn-toggle-voice-mode');
    if (toggleBtn && typeof opts.onToggleVoiceMode === 'function') {
      toggleBtn.addEventListener('click', function() {
        opts.onToggleVoiceMode();
      });
    }

    var convBtn = containerEl.querySelector('#btn-launch-conversation');
    if (convBtn && typeof opts.onLaunchConversation === 'function') {
      convBtn.addEventListener('click', function() {
        opts.onLaunchConversation();
      });
    }

    if (!opts.voiceMode || !q) return;

    var repeatBtn = containerEl.querySelector('#btn-repeat-question');
    if (repeatBtn) {
      repeatBtn.addEventListener('click', function() {
        speakPrompt(q.spokenPrompt || q.prompt, lang);
      });
    }

    var micBtn = containerEl.querySelector('#voice-mic-btn');
    var statusLabel = containerEl.querySelector('#voice-status-label');
    var inputEl = containerEl.querySelector('#voice-transcript-input');
    var checkBtn = containerEl.querySelector('#btn-check-voice');
    var retryBtn = containerEl.querySelector('#btn-retry-voice');
    var skipBtn = containerEl.querySelector('#btn-skip-voice');

    var isHi = String(lang).indexOf('hi') === 0;
    var listeningNow = false;

    async function runListen() {
      if (!root.VoiceIO || opts.isAnswered) return;
      if (listeningNow) {
        root.VoiceIO.stopListening();
        listeningNow = false;
        if (micBtn) { micBtn.classList.remove('listening'); micBtn.textContent = '🎤'; }
        if (statusLabel) { statusLabel.classList.remove('listening'); statusLabel.textContent = isHi ? 'माइक रुका। फिर से टैप करें।' : 'Stopped listening. Tap to retry.'; }
        return;
      }

      listeningNow = true;
      if (micBtn) { micBtn.classList.add('listening'); micBtn.textContent = '⏹️'; }
      if (statusLabel) { statusLabel.classList.add('listening'); statusLabel.textContent = isHi ? '🔴 सुन रहा हूँ... स्पष्ट बोलें' : '🔴 Listening... Speak clearly'; }

      var res = await root.VoiceIO.listen({
        lang: lang,
        maxMs: 8500,
        onInterim: function(text) {
          if (inputEl) inputEl.value = text;
        }
      });

      listeningNow = false;
      if (micBtn) { micBtn.classList.remove('listening'); micBtn.textContent = '🎤'; }
      if (statusLabel) statusLabel.classList.remove('listening');

      if (res && res.transcript) {
        if (inputEl) inputEl.value = res.transcript;
        if (statusLabel) statusLabel.textContent = isHi ? 'उत्तर सुन लिया। जाँचें दबाएँ या सुधारें।' : 'Got it! Tap Check Answer or edit.';
      } else {
        if (statusLabel) statusLabel.textContent = isHi ? 'आवाज़ साफ़ नहीं थी। कृपया फिर कोशिश करें।' : "I didn't catch that. Tap mic to try again.";
      }
    }

    if (micBtn) micBtn.addEventListener('click', runListen);
    if (retryBtn) retryBtn.addEventListener('click', function() {
      if (inputEl) inputEl.value = '';
      runListen();
    });
    if (skipBtn && typeof opts.onSkip === 'function') {
      skipBtn.addEventListener('click', function() {
        if (root.VoiceIO) { root.VoiceIO.stopListening(); root.VoiceIO.stopSpeaking(); }
        opts.onSkip();
      });
    }

    if (checkBtn) {
      checkBtn.addEventListener('click', async function() {
        var spoken = inputEl ? inputEl.value.trim() : '';
        if (!spoken) {
          if (statusLabel) statusLabel.textContent = isHi ? 'पहले बोलें या उत्तर लिखें!' : 'Speak or type an answer first!';
          return;
        }

        var isCorrect = false;
        var feedback = '';

        if (root.VoiceGrader && q.type !== 'open') {
          var ruleRes = root.VoiceGrader.gradeClosed({
            transcript: spoken,
            accepted: Array.isArray(q.accepted) ? q.accepted : [],
            lang: lang
          });
          isCorrect = Boolean(ruleRes.correct);
          feedback = isCorrect
            ? (isHi ? 'शाबाश! बिल्कुल सही उत्तर।' : 'Great job! ' + (q.explanation || ''))
            : (isHi ? ('सही उत्तर: ' + (q.expected || '') + '. ' + (q.explanation || '')) : ('Expected: ' + (q.expected || '') + '. ' + (q.explanation || '')));
        }

        if (!isCorrect && root.LLMProviders) {
          var cfg = root.LLMProviders.getSettings ? root.LLMProviders.getSettings() : { provider: 'off' };
          if (cfg && cfg.provider && cfg.provider !== 'off') {
            checkBtn.disabled = true;
            if (statusLabel) statusLabel.textContent = isHi ? '🤔 जाँच हो रही है...' : '🤔 Checking with AI...';
            try {
              var aiRes = await root.LLMProviders.grade({
                question: q.prompt,
                expected: q.expected || '',
                rubric: q.rubric || q.explanation || '',
                transcript: spoken,
                lang: lang,
                studentClass: 5
              });
              isCorrect = Boolean(aiRes.correct);
              feedback = aiRes.feedback || aiRes.correction || feedback;
            } catch (e) {}
            checkBtn.disabled = false;
          }
        }

        speakPrompt(feedback || (isCorrect ? 'Correct!' : ('The answer is ' + (q.expected || ''))), lang);
        if (typeof opts.onAnswerEvaluated === 'function') {
          opts.onAnswerEvaluated({ id: q.id, correct: isCorrect, transcript: spoken, feedback: feedback });
        }
      });
    }
  }

  var ClassicVoiceDock = {
    speakPrompt: speakPrompt,
    renderToggleBarHtml: renderToggleBarHtml,
    renderDockHtml: renderDockHtml,
    mount: mount
  };

  root.ClassicVoiceDock = ClassicVoiceDock;
  if (typeof module !== 'undefined' && module.exports) {
    module.exports = ClassicVoiceDock;
  }
})(typeof window !== 'undefined' ? window : globalThis);
