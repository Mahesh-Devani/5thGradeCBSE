/**
 * 5th Grade CBSE — Full-Screen Conversation Mode UI Controller
 * ============================================================
 * Renders interactive live voice chat overlay over any opted-in subject app.
 * Connects ConversationEngine + ConversationAudio + VisualAdapter + LLMProviders.
 */

(function(root) {
  'use strict';

  var THINKING_FILLER_DELAY_MS = 2500;

  function escapeHtml(str) {
    if (!str) return '';
    return String(str)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;')
      .replace(/'/g, '&#39;');
  }

  function highlightWordInHtml(text, charIndex, charLength) {
    if (typeof charIndex !== 'number' || charLength <= 0 || charIndex >= text.length) {
      return escapeHtml(text);
    }
    var before = text.slice(0, charIndex);
    var word = text.slice(charIndex, charIndex + charLength);
    var after = text.slice(charIndex + charLength);
    return escapeHtml(before) + '<span class="conv-word-active">' + escapeHtml(word) + '</span>' + escapeHtml(after);
  }

  function open(options) {
    options = options || {};
    if (typeof document === 'undefined') return null;

    var topicId = options.topicId || 'general';
    var topicTitle = options.topicTitle || 'Live Voice Tutor';
    var items = Array.isArray(options.items) ? options.items : [];
    var onResult = typeof options.onResult === 'function' ? options.onResult : function() {};
    var onUseClassicVoice = typeof options.onUseClassicVoice === 'function' ? options.onUseClassicVoice : function() {};
    var homeUrl = options.homeUrl || '../index.html';

    var settings = (root.LLMProviders && root.LLMProviders.getSettings) ? root.LLMProviders.getSettings() : { provider: 'off', speechRate: 1.0, lang: 'en-IN', conversation: {} };
    var convCfg = settings.conversation || {};
    var provider = settings.provider || 'off';

    // Remove previous overlay if still mounted
    var oldEl = document.getElementById('conv-overlay');
    if (oldEl && oldEl.parentNode) oldEl.parentNode.removeChild(oldEl);
    var oldLb = document.getElementById('conv-lightbox');
    if (oldLb && oldLb.parentNode) oldLb.parentNode.removeChild(oldLb);

    var overlay = document.createElement('div');
    overlay.id = 'conv-overlay';
    overlay.className = 'conv-overlay active';
    overlay.setAttribute('role', 'dialog');
    overlay.setAttribute('aria-modal', 'true');
    overlay.setAttribute('aria-label', 'Live Voice Conversation Tutor');

    overlay.innerHTML =
      '<div class="conv-header">' +
        '<div class="conv-header-left">' +
          '<div class="conv-topic-title" id="conv-topic-title">💬 ' + escapeHtml(topicTitle) + '</div>' +
          '<div class="conv-progress-dots" id="conv-progress-dots"></div>' +
        '</div>' +
        '<div class="conv-header-actions">' +
          '<button type="button" class="conv-hdr-btn" id="conv-btn-pause">⏸️ Pause</button>' +
          '<button type="button" class="conv-hdr-btn danger" id="conv-btn-end">✕ End</button>' +
        '</div>' +
      '</div>' +
      '<div class="conv-visual-stage" id="conv-visual-stage" style="display:none;"></div>' +
      '<div class="conv-chat-scroll" id="conv-chat-scroll"></div>' +
      '<div class="conv-dock" id="conv-dock">' +
        '<div class="conv-status-row">' +
          '<span class="conv-status-pill" id="conv-status-pill">Ready</span>' +
          '<button type="button" class="conv-skip-speaking-btn" id="conv-btn-skip-speaking" style="display:none;">⏭️ Tap to skip speaking</button>' +
        '</div>' +
        '<div class="conv-controls-main">' +
          '<button type="button" class="conv-action-chip" id="conv-btn-mute">🔊 Mic On</button>' +
          '<button type="button" class="conv-action-chip" id="conv-btn-repeat">🔁 Repeat</button>' +
          '<button type="button" class="conv-mic-btn" id="conv-btn-mic" aria-label="Conversation Microphone">🎤</button>' +
          '<button type="button" class="conv-action-chip" id="conv-btn-options" style="display:none;">📋 Options</button>' +
          '<button type="button" class="conv-action-chip" id="conv-btn-hint">💡 Hint</button>' +
          '<button type="button" class="conv-action-chip" id="conv-btn-skip">⏭️ Skip</button>' +
        '</div>' +
        '<form class="conv-text-form" id="conv-text-form">' +
          '<input type="text" id="conv-text-input" class="conv-text-input" placeholder="Type your answer if muted or noisy..." autocomplete="off" />' +
          '<button type="submit" id="conv-text-send" class="conv-text-send">Send</button>' +
        '</form>' +
      '</div>';

    var lightbox = document.createElement('div');
    lightbox.id = 'conv-lightbox';
    lightbox.className = 'conv-lightbox';
    lightbox.innerHTML =
      '<img id="conv-lightbox-img" src="" alt="" />' +
      '<div id="conv-lightbox-svg" class="conv-lightbox-svg" style="display:none;"></div>' +
      '<button type="button" class="conv-lightbox-close" id="conv-lightbox-close">✕ Close Picture</button>';

    document.body.appendChild(overlay);
    document.body.appendChild(lightbox);

    var chatScroll = document.getElementById('conv-chat-scroll');
    var visualStage = document.getElementById('conv-visual-stage');
    var dotsEl = document.getElementById('conv-progress-dots');
    var statusPill = document.getElementById('conv-status-pill');
    var btnPause = document.getElementById('conv-btn-pause');
    var btnEnd = document.getElementById('conv-btn-end');
    var btnSkipSpeaking = document.getElementById('conv-btn-skip-speaking');
    var btnMute = document.getElementById('conv-btn-mute');
    var btnMic = document.getElementById('conv-btn-mic');
    var btnRepeat = document.getElementById('conv-btn-repeat');
    var btnOptions = document.getElementById('conv-btn-options');
    var btnHint = document.getElementById('conv-btn-hint');
    var btnSkip = document.getElementById('conv-btn-skip');
    var textForm = document.getElementById('conv-text-form');
    var textInput = document.getElementById('conv-text-input');
    var dockEl = document.getElementById('conv-dock');

    var lbClose = document.getElementById('conv-lightbox-close');
    if (lbClose) lbClose.addEventListener('click', function() { lightbox.classList.remove('active'); });
    lightbox.addEventListener('click', function(e) {
      if (e.target === lightbox) lightbox.classList.remove('active');
    });

    function closeOverlay() {
      if (engine) engine.stop();
      if (audio) audio.cleanup();
      if (audio) audio.detachLifecycleGuards();
      if (overlay.parentNode) overlay.parentNode.removeChild(overlay);
      if (lightbox.parentNode) lightbox.parentNode.removeChild(lightbox);
    }

    // Rule 5: Require AI engine (if Off, show friendly notice & offer Classic Voice)
    if (provider === 'off' || convCfg.enabled === false) {
      dockEl.style.display = 'none';
      btnPause.style.display = 'none';
      var reasonHeading = convCfg.enabled === false ? '💬 Conversation Mode is Turned Off' : '🤖 Conversation Mode Needs an AI Engine';
      var reasonBody = convCfg.enabled === false
        ? 'You can re-enable Live Conversation in Voice & AI Settings on the Home Hub, or practice right now using Classic Voice Q&A.'
        : 'Live voice chat needs a local WebLLM model or a cloud AI provider (Claude, OpenAI, Gemini). Classic Voice Q&A works completely offline right now without AI!';
      chatScroll.innerHTML =
        '<div class="conv-notice-card">' +
          '<h4>' + reasonHeading + '</h4>' +
          '<p>' + reasonBody + '</p>' +
          '<div class="conv-notice-actions">' +
            '<button type="button" class="btn btn-primary" id="conv-use-classic">🎙️ Use Classic Voice Instead</button>' +
            '<a href="' + escapeHtml(homeUrl) + '" class="btn btn-secondary" style="text-decoration:none; display:inline-flex; align-items:center; justify-content:center;">🏠 Configure Voice &amp; AI Settings</a>' +
          '</div>' +
        '</div>';
      btnEnd.addEventListener('click', closeOverlay);
      var classicBtn = document.getElementById('conv-use-classic');
      if (classicBtn) {
        classicBtn.addEventListener('click', function() {
          closeOverlay();
          onUseClassicVoice();
        });
      }
      return { close: closeOverlay };
    }

    // Initialize Progress Dots
    var cappedCount = Math.min(items.length, convCfg.sessionCapItems || 10);
    var dotStatuses = [];
    for (var d = 0; d < cappedCount; d++) dotStatuses.push('pending');

    function renderDots(activeIdx) {
      var html = '';
      if (dotStatuses.length <= 14) {
        for (var i = 0; i < dotStatuses.length; i++) {
          var cls = 'conv-dot';
          if (i === activeIdx) cls += ' current';
          else if (dotStatuses[i] === 'correct') cls += ' correct';
          else if (dotStatuses[i] === 'incorrect') cls += ' incorrect';
          html += '<span class="' + cls + '"></span>';
        }
      } else {
        html = '<span style="font-size:0.78rem; color:#93c5fd; font-weight:600;">Question ' + (Math.min(activeIdx + 1, dotStatuses.length)) + ' / ' + dotStatuses.length + '</span>';
      }
      dotsEl.innerHTML = html;
    }
    renderDots(0);

    var interimBubbleRow = null;
    var activeTutorBubble = null;
    var activeTutorText = '';
    var pendingItemVisual = null;

    function bindVisualCardEvents(containerEl) {
      if (!containerEl) return;
      var modeToggleBtn = containerEl.querySelector('.conv-visual-mode-toggle');
      if (modeToggleBtn) {
        modeToggleBtn.addEventListener('click', function(e) {
          e.stopPropagation();
          var imgElStage = containerEl.querySelector('.conv-visual-img');
          var svgBoxStage = containerEl.querySelector('.conv-visual-alt-svg');
          var nextMode = modeToggleBtn.getAttribute('data-mode') === 'photo' ? 'svg' : 'photo';
          modeToggleBtn.setAttribute('data-mode', nextMode);
          if (imgElStage) imgElStage.style.display = nextMode === 'photo' ? 'block' : 'none';
          if (svgBoxStage) svgBoxStage.style.display = nextMode === 'svg' ? 'block' : 'none';
          var tapBtnCur = containerEl.querySelector('.conv-visual-tap');
          if (tapBtnCur) tapBtnCur.setAttribute('data-enlarge-kind', nextMode === 'svg' ? 'svg' : 'image');
        });
      }
      var imgNode = containerEl.querySelector('.conv-visual-img');
      if (imgNode && imgNode.addEventListener) {
        imgNode.addEventListener('error', function() {
          var fallbackMsg = containerEl.querySelector('.conv-visual-zoom-hint');
          if (fallbackMsg) fallbackMsg.textContent = '⚠️ Diagram image could not load';
        });
      }
      var tapBtn = containerEl.querySelector('.conv-visual-tap');
      if (tapBtn) {
        tapBtn.addEventListener('click', function() {
          var imgEl = document.getElementById('conv-lightbox-img');
          var svgLb = document.getElementById('conv-lightbox-svg');
          var enlargeKind = tapBtn.getAttribute('data-enlarge-kind') || 'image';
          if (enlargeKind === 'svg') {
            var activeSvg = containerEl.querySelector('.conv-visual-alt-svg svg') || containerEl.querySelector('.conv-visual-svg svg');
            if (imgEl) imgEl.style.display = 'none';
            if (svgLb) {
              svgLb.innerHTML = activeSvg ? activeSvg.outerHTML : '';
              svgLb.style.display = 'flex';
            }
          } else {
            if (svgLb) { svgLb.innerHTML = ''; svgLb.style.display = 'none'; }
            if (imgEl) {
              imgEl.style.display = 'block';
              imgEl.src = tapBtn.getAttribute('data-enlarge-ref') || '';
              imgEl.alt = tapBtn.getAttribute('data-enlarge-alt') || '';
            }
          }
          lightbox.classList.add('active');
        });
      }
    }

    function appendBubble(role, text, isInterim, visualObj) {
      if (isInterim) {
        if (!interimBubbleRow) {
          interimBubbleRow = document.createElement('div');
          interimBubbleRow.className = 'conv-bubble-row student';
          interimBubbleRow.innerHTML = '<div class="conv-bubble student interim"></div>';
          chatScroll.appendChild(interimBubbleRow);
        }
        interimBubbleRow.firstChild.textContent = '🎤 ' + text;
        chatScroll.scrollTop = chatScroll.scrollHeight;
        return;
      }

      if (role === 'student' && interimBubbleRow) {
        if (interimBubbleRow.parentNode) interimBubbleRow.parentNode.removeChild(interimBubbleRow);
        interimBubbleRow = null;
      }

      var row = document.createElement('div');
      row.className = 'conv-bubble-row ' + role;
      var bubble = document.createElement('div');
      bubble.className = 'conv-bubble ' + role;
      var textWrap = document.createElement('div');
      textWrap.className = 'conv-bubble-text';
      textWrap.textContent = text;
      bubble.appendChild(textWrap);

      if (role === 'tutor' && visualObj && root.VisualAdapter) {
        var visualBox = document.createElement('div');
        visualBox.className = 'conv-bubble-visual';
        visualBox.innerHTML = root.VisualAdapter.renderVisualCardHtml(visualObj);
        bindVisualCardEvents(visualBox);
        bubble.appendChild(visualBox);
      }

      row.appendChild(bubble);
      chatScroll.appendChild(row);
      chatScroll.scrollTop = chatScroll.scrollHeight;

      if (role === 'tutor') {
        activeTutorBubble = textWrap;
        activeTutorText = text;
      }
    }

    function updateStatusUI(ev) {
      btnMic.className = 'conv-mic-btn';
      statusPill.className = 'conv-status-pill';
      btnSkipSpeaking.style.display = 'none';

      if (ev.muted) {
        btnMic.classList.add('muted');
        btnMic.textContent = '🔇';
        btnMute.textContent = '🔇 Muted';
        statusPill.classList.add('muted');
        statusPill.textContent = '🔇 Mic Muted (Type below or Unmute)';
        return;
      }

      btnMute.textContent = '🔊 Mic On';

      if (ev.speaking) {
        btnMic.classList.add('speaking');
        btnMic.textContent = '🔊';
        btnSkipSpeaking.style.display = 'inline-flex';
        statusPill.textContent = '🔊 Tutor speaking...';
      } else if (ev.state === 'EVALUATING') {
        btnMic.classList.add('thinking');
        btnMic.textContent = '🤔';
        statusPill.classList.add('thinking');
        statusPill.textContent = '🤔 Checking answer...';
      } else if (ev.listening) {
        btnMic.classList.add('listening');
        btnMic.textContent = '🎤';
        statusPill.classList.add('listening');
        statusPill.textContent = '🎤 Listening... Take your time';
      } else if (ev.state === 'PAUSED') {
        btnMic.textContent = '⏸️';
        statusPill.textContent = '⏸️ Paused';
      } else if (ev.state === 'WRAPUP') {
        btnMic.textContent = '🌟';
        statusPill.textContent = '🌟 Session Complete!';
      } else {
        btnMic.textContent = '🎤';
        statusPill.textContent = 'Ready';
      }
    }

    var audio = root.ConversationAudio.createAudioController();
    var thinkingFillerTimer = null;

    if (!audio.hasSTT()) {
      appendBubble('tutor', 'Voice microphone is not supported in this browser, so you can read along and type your answers below!');
    }

    var audioTtsAdapter = {
      speak: function(text, opts) {
        var liveSettings = (root.LLMProviders && root.LLMProviders.getSettings) ? root.LLMProviders.getSettings() : settings;
        var speakLang = (opts && opts.lang) || liveSettings.lang || 'en-IN';
        var voiceMap = liveSettings.ttsVoice || {};
        return audio.speak(text, {
          lang: speakLang,
          rate: (opts && opts.rate) || liveSettings.speechRate || 1.0,
          ttsSource: liveSettings.ttsSource || 'auto',
          voiceName: voiceMap[speakLang] || '',
          bridgeUrl: (liveSettings.endpoints && liveSettings.endpoints.ollama) || '',
          onBoundary: function(b) {
            if (activeTutorBubble && activeTutorText) {
              var offset = activeTutorText.indexOf(b.text);
              if (offset !== -1) {
                activeTutorBubble.innerHTML = highlightWordInHtml(activeTutorText, offset + b.charIndex, b.charLength);
              }
            }
          },
          onFinished: function() {
            if (activeTutorBubble && activeTutorText) {
              activeTutorBubble.textContent = activeTutorText;
            }
          }
        });
      },
      stopSpeaking: function() { audio.stopSpeaking(); }
    };

    var audioSttAdapter = {
      startListening: function(opts) {
        return audio.listenWithPatience({
          lang: (opts && opts.lang) || settings.lang || 'en-IN',
          patience: convCfg.patience || 'normal',
          onInterim: function(interim) {
            if (interim) appendBubble('student', interim, true);
          }
        });
      },
      stopListening: function() { audio.stopListening(); }
    };

    var currentItemIdx = 0;
    var optionsPolicy = convCfg.optionsPolicy || 'on_demand';
    var engine = root.ConversationEngine.createEngine({
      items: items,
      provider: provider,
      maxItems: cappedCount,
      bargeIn: Boolean(convCfg.bargeIn),
      optionsPolicy: optionsPolicy,
      speechRate: settings.speechRate || 1.0,
      tts: audioTtsAdapter,
      stt: audioSttAdapter,
      llm: root.LLMProviders,
      grader: root.VoiceGrader,
      onResult: function(res) {
        if (currentItemIdx < dotStatuses.length) {
          dotStatuses[currentItemIdx] = res.verdict === 'correct' ? 'correct' : 'incorrect';
        }
        onResult(res);
      },
      onComplete: function(summary) {
        root.ConversationEngine.saveTranscriptForParent(
          { topicId: topicId, score: summary.score, history: summary.history },
          Boolean(convCfg.keepTranscriptForParent)
        );
      },
      onEvent: function(ev) {
        if (ev.type === 'tutor_say' && ev.text) {
          var visualForBubble = pendingItemVisual;
          pendingItemVisual = null;
          appendBubble('tutor', ev.text, false, visualForBubble);
        } else if (ev.type === 'student_say' && ev.text) {
          appendBubble('student', ev.text, false);
        } else if (ev.type === 'notice' && ev.text) {
          appendBubble('tutor', ev.text, false);
        } else if (ev.type === 'thinking_start') {
          if (thinkingFillerTimer) clearTimeout(thinkingFillerTimer);
          thinkingFillerTimer = setTimeout(function() {
            if (engine && engine.getState() === 'EVALUATING') {
              audioTtsAdapter.speak('Hmm, let me check that.', { lang: settings.lang || 'en-IN', rate: settings.speechRate || 1.0 });
            }
          }, THINKING_FILLER_DELAY_MS);
        } else if (ev.type === 'thinking_stop') {
          if (thinkingFillerTimer) {
            clearTimeout(thinkingFillerTimer);
            thinkingFillerTimer = null;
          }
        } else if (ev.type === 'item') {
          currentItemIdx = ev.index;
          renderDots(ev.index);
          if (btnOptions) {
            var showOptBtn = ev.item && Array.isArray(ev.item.options) && ev.item.options.length > 0 && (optionsPolicy !== 'off' || ev.item.requiresOptions);
            btnOptions.style.display = showOptBtn ? 'inline-flex' : 'none';
          }
          if (ev.item && ev.item.visual && root.VisualAdapter) {
            pendingItemVisual = ev.item.visual;
            // Compact sticky quick-zoom bar for active visual question (full visual also stays pinned inside Q bubble)
            visualStage.innerHTML =
              '<button type="button" class="conv-visual-stage-pill" aria-label="View active question diagram fullscreen">' +
                '🖼️ Question ' + (ev.index + 1) + ' Diagram Attached — 🔍 Tap to Enlarge' +
              '</button>';
            visualStage.style.display = 'block';
            var stagePill = visualStage.querySelector('.conv-visual-stage-pill');
            if (stagePill) {
              var activeVisSnap = ev.item.visual;
              stagePill.addEventListener('click', function() {
                var imgEl = document.getElementById('conv-lightbox-img');
                var svgLb = document.getElementById('conv-lightbox-svg');
                if (activeVisSnap.kind === 'svg') {
                  if (imgEl) imgEl.style.display = 'none';
                  if (svgLb) {
                    var inlineCardSvg = chatScroll.querySelector('.conv-visual-card[data-visual-id="' + activeVisSnap.id + '"] svg');
                    svgLb.innerHTML = inlineCardSvg ? inlineCardSvg.outerHTML : '';
                    svgLb.style.display = 'flex';
                  }
                } else {
                  if (svgLb) { svgLb.innerHTML = ''; svgLb.style.display = 'none'; }
                  if (imgEl) {
                    imgEl.style.display = 'block';
                    imgEl.src = activeVisSnap.ref || '';
                    imgEl.alt = activeVisSnap.alt || '';
                  }
                }
                lightbox.classList.add('active');
              });
            }
          } else {
            pendingItemVisual = null;
            visualStage.innerHTML = '';
            visualStage.style.display = 'none';
          }
        }
        updateStatusUI(ev);
      }
    });

    if (!audio.hasSTT()) {
      engine.setMuted(true);
    }

    // Lifecycle cleanup on navigation or backgrounding
    audio.attachLifecycleGuards(function() {
      if (engine && engine.getState() !== 'IDLE' && engine.getState() !== 'WRAPUP') {
        engine.pause();
        btnPause.textContent = '▶️ Resume';
      }
    });

    btnEnd.addEventListener('click', closeOverlay);

    btnPause.addEventListener('click', function() {
      if (engine.getState() === 'PAUSED') {
        btnPause.textContent = '⏸️ Pause';
        engine.resume();
      } else {
        engine.pause();
        btnPause.textContent = '▶️ Resume';
      }
    });

    btnSkipSpeaking.addEventListener('click', function() {
      engine.skipSpeaking();
    });

    btnMute.addEventListener('click', function() {
      engine.toggleMute();
    });

    btnMic.addEventListener('click', function() {
      if (engine.isSpeaking()) {
        engine.skipSpeaking();
      } else if (engine.isMuted()) {
        engine.setMuted(false);
      }
    });

    btnRepeat.addEventListener('click', function() { engine.triggerRepeat(); });
    if (btnOptions) btnOptions.addEventListener('click', function() { engine.triggerOptions(); });
    btnHint.addEventListener('click', function() { engine.triggerHint(); });
    btnSkip.addEventListener('click', function() { engine.triggerSkip(); });

    textForm.addEventListener('submit', function(e) {
      e.preventDefault();
      var val = textInput.value.trim();
      if (!val) return;
      textInput.value = '';
      engine.submitText(val);
    });

    engine.start();

    return {
      engine: engine,
      close: closeOverlay
    };
  }

  var ConversationUI = {
    open: open
  };

  root.ConversationUI = ConversationUI;
  if (typeof module !== 'undefined' && module.exports) {
    module.exports = ConversationUI;
  }

})(typeof window !== 'undefined' ? window : globalThis);
