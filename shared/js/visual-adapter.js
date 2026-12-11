/**
 * 5th Grade CBSE — Generic Visual Question Adapter & Safe Renderer
 * ================================================================
 * Adapts subject question datasets (images, picture rounds, SVGs, maps)
 * into the unified Conversation Visual contract:
 *   { id, kind: 'image'|'svg'|'map'|'custom', ref, alt, description }
 *
 * Security & Safety:
 * - Never allows external URLs (http/https/protocol-relative/javascript:).
 * - Sanitizes SVG strings against inline scripts and event handlers.
 * - Generates plain-text description for LLMs without exposing answer keys.
 */

(function(root) {
  'use strict';

  function stripHtml(str) {
    if (!str) return '';
    return String(str)
      .replace(/<br\s*\/?>/gi, ' ')
      .replace(/<[^>]+>/g, ' ')
      .replace(/&nbsp;/g, ' ')
      .replace(/&amp;/g, '&')
      .replace(/&lt;/g, '<')
      .replace(/&gt;/g, '>')
      .replace(/\s+/g, ' ')
      .trim();
  }

  function escapeAttr(str) {
    return String(str || '')
      .replace(/&/g, '&amp;')
      .replace(/"/g, '&quot;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;');
  }

  function isSafeLocalRef(ref) {
    if (!ref || typeof ref !== 'string') return false;
    var trimmed = ref.trim();
    if (!trimmed) return false;
    if (/^(https?:)?\/\//i.test(trimmed)) return false;
    if (/^(javascript|vbscript):/i.test(trimmed)) return false;
    if (/^data:text\/html/i.test(trimmed)) return false;
    return true;
  }

  function sanitizeSvg(svgStr) {
    if (!svgStr || typeof svgStr !== 'string') return '';
    return svgStr
      .replace(/<script[\s\S]*?<\/script>/gi, '')
      .replace(/\son[a-z]+\s*=\s*(['"])[\s\S]*?\1/gi, '');
  }

  function prefixAsset(ref, prefix) {
    if (!prefix) return ref;
    if (ref.indexOf('../') === 0 || ref.indexOf('./') === 0 || ref.indexOf('/') === 0 || ref.indexOf('data:') === 0) {
      return ref;
    }
    var cleanPrefix = prefix.endsWith('/') ? prefix : (prefix + '/');
    return cleanPrefix + ref;
  }

  /**
   * Normalize any raw curriculum question/scene item into a safe Visual contract object or null
   */
  function normalizeVisual(rawItem, options) {
    if (!rawItem || typeof rawItem !== 'object') return null;
    options = options || {};
    var assetPrefix = options.assetPrefix || '';
    var fallbackId = rawItem.id ? ('vis_' + rawItem.id) : 'vis_item';

    // 1. Explicit unified visual object
    if (rawItem.visual && typeof rawItem.visual === 'object') {
      var v = rawItem.visual;
      if (!isSafeLocalRef(v.ref)) return null;
      var kind = (v.kind === 'image' || v.kind === 'svg' || v.kind === 'map' || v.kind === 'custom') ? v.kind : 'image';
      var refVal = kind === 'image' ? prefixAsset(v.ref.trim(), assetPrefix) : (kind === 'svg' ? sanitizeSvg(v.ref) : v.ref.trim());
      return {
        id: String(v.id || fallbackId),
        kind: kind,
        ref: refVal,
        badge: v.badge || '',
        alt: stripHtml(v.alt || v.description || rawItem.title || 'Lesson visual'),
        description: stripHtml(v.description || v.alt || rawItem.title || rawItem.prompt || 'Study visual')
      };
    }

    if (rawItem.image || rawItem.realImage) {
      var imgRef = rawItem.image || rawItem.realImage || '';
      if (!isSafeLocalRef(imgRef)) return null;
      var safePath = prefixAsset(imgRef.trim(), assetPrefix);
      var promptCue = stripHtml(rawItem.visualDescription || rawItem.caption || rawItem.imageAlt || rawItem.subtitle || rawItem.body || rawItem.question || rawItem.title || 'Lesson illustration');
      var visOut = {
        id: fallbackId,
        kind: 'image',
        ref: safePath,
        alt: stripHtml(rawItem.imageAlt || rawItem.caption || rawItem.title || ('Illustration for ' + (rawItem.id || 'question'))),
        description: promptCue
      };
      if (rawItem.svg && typeof rawItem.svg === 'string' && rawItem.svg.indexOf('<svg') !== -1) {
        visOut.altSvg = sanitizeSvg(rawItem.svg);
      }
      return visOut;
    }

    // 3. General Knowledge Picture Quiz (`svgGraphic` + `imageBadge`)
    if (rawItem.svgGraphic) {
      if (!isSafeLocalRef(rawItem.svgGraphic)) return null;
      var titlePart = rawItem.title ? (rawItem.title + ': ') : '';
      return {
        id: fallbackId,
        kind: 'custom',
        ref: String(rawItem.svgGraphic).trim(),
        badge: rawItem.imageBadge || '🖼️',
        alt: stripHtml(rawItem.title || 'Picture clue'),
        description: stripHtml(rawItem.visualDescription || (titlePart + (rawItem.prompt || '')))
      };
    }

    // 4. Inline SVG string (`svg` property on question or geometry object)
    if (rawItem.svg && typeof rawItem.svg === 'string' && rawItem.svg.indexOf('<svg') !== -1) {
      return {
        id: fallbackId,
        kind: 'svg',
        ref: sanitizeSvg(rawItem.svg),
        alt: stripHtml(rawItem.title || rawItem.name || 'Vector diagram'),
        description: stripHtml(rawItem.visualDescription || rawItem.desc || rawItem.prompt || rawItem.question || rawItem.title || 'Vector diagram')
      };
    }

    return null;
  }

  function isChoiceRequiredQuestion(prompt, options) {
    if (!Array.isArray(options) || options.length === 0) return false;
    var p = stripHtml(prompt || '').toLowerCase();
    if (/which\s+(?:of\s+the\s+following|statement|sentence|animal|option|two|one|below)|identify\b.*(?:respectively|following)|all\s+of\s+the\s+above|none\s+of\s+the\s+above|\bnot\s+(?:true|correct)\b|:\s*$/.test(p)) {
      return true;
    }
    return false;
  }

  function scrubExpectedFromDescription(desc, expected) {
    var out = String(desc || '');
    if (expected && typeof expected === 'string' && expected.length > 3) {
      var esc = expected.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
      out = out.replace(new RegExp(esc, 'gi'), '[target]');
    }
    return out;
  }

  /**
   * Reference Picture-Bearing Source Adapter: General Knowledge Picture Rounds (12 items)
   */
  function adaptGKPictureRounds(gkData, monthId) {
    if (!gkData || !gkData.pictureQuizzes) return [];
    var months = monthId ? [monthId] : Object.keys(gkData.pictureQuizzes);
    var out = [];

    for (var m = 0; m < months.length; m++) {
      var list = gkData.pictureQuizzes[months[m]] || [];
      for (var i = 0; i < list.length; i++) {
        var q = list[i];
        var options = Array.isArray(q.options) ? q.options.slice() : [];
        var ansIdx = typeof q.answer === 'number' ? q.answer : (typeof q.correct === 'number' ? q.correct : 0);
        var expected = options[ansIdx] || '';
        var letters = ['a', 'b', 'c', 'd'];
        var letter = letters[ansIdx] || '';

        var accepted = [expected];
        if (letter) {
          accepted.push(letter, 'option ' + letter, 'choice ' + letter);
        }

        out.push({
          id: q.id || ('gk_pic_' + months[m] + '_' + i),
          prompt: stripHtml(q.prompt),
          spokenPrompt: stripHtml(q.prompt),
          lang: 'en-IN',
          type: 'closed',
          options: options,
          requiresOptions: isChoiceRequiredQuestion(q.prompt, options),
          accepted: accepted,
          expected: expected,
          explanation: stripHtml(q.explanation || ''),
          hint: q.title ? ('Think about: ' + q.title) : stripHtml(q.explanation || ''),
          rubric: stripHtml(q.explanation || ''),
          visual: normalizeVisual(q)
        });
      }
    }

    return out;
  }

  /**
   * Generic Adapter for Science Chapter Question Banks (covers all 57 Science visual questions)
   */
  function adaptScienceQuestions(chapterData, assetPrefix) {
    if (!chapterData || !Array.isArray(chapterData.questions)) return [];
    var letters = ['a', 'b', 'c', 'd'];
    var diagramCaptionByPath = {};
    var learnSources = Array.isArray(chapterData.learnSections)
      ? chapterData.learnSections
      : (Array.isArray(chapterData.concepts) ? chapterData.concepts : []);
    for (var ls = 0; ls < learnSources.length; ls++) {
      var cards = learnSources[ls].diagrams || learnSources[ls].cards || [];
      for (var d = 0; d < cards.length; d++) {
        if (cards[d] && cards[d].image && cards[d].caption) {
          diagramCaptionByPath[String(cards[d].image).trim()] = stripHtml(cards[d].caption);
        }
      }
    }

    var out = [];

    for (var i = 0; i < chapterData.questions.length; i++) {
      var q = chapterData.questions[i];
      var options = Array.isArray(q.options) ? q.options.slice() : [];
      var ansIdx = typeof q.correct === 'number' ? q.correct : 0;
      var expected = options[ansIdx] || '';
      var letter = letters[ansIdx] || '';
      var accepted = expected ? [expected] : [];
      if (letter) {
        accepted.push(letter, 'option ' + letter, 'choice ' + letter);
      }

      var rawPrompt = q.body || q.question || '';
      var visual = normalizeVisual(q, { assetPrefix: assetPrefix !== undefined ? assetPrefix : '../science/' });
      if (visual && q.image && !q.visualDescription && diagramCaptionByPath[q.image]) {
        var extraCue = scrubExpectedFromDescription(diagramCaptionByPath[q.image], expected);
        if (visual.description.indexOf(extraCue) === -1) {
          visual.description = (visual.description + ' Diagram note: ' + extraCue).trim();
        }
      }

      out.push({
        id: q.id || ('sci_q_' + i),
        prompt: stripHtml(rawPrompt),
        spokenPrompt: stripHtml(rawPrompt).replace(/_{2,}/g, 'blank'),
        lang: 'en-IN',
        type: options.length > 0 ? 'closed' : 'open',
        options: options,
        requiresOptions: isChoiceRequiredQuestion(rawPrompt, options),
        accepted: accepted,
        expected: expected,
        explanation: stripHtml(q.explanation || ''),
        hint: stripHtml(q.takeaway || q.metacognitiveClue || q.explanation || ''),
        rubric: stripHtml(q.explanation || q.takeaway || ''),
        visual: visual
      });
    }

    return out;
  }

  /**
   * Generic Adapter for Social Science Chapters (blank, tf, mcq, match, short, long + chapter diagrams)
   */
  function adaptSSTQuestions(chapterData, assetPrefix) {
    if (!chapterData || !Array.isArray(chapterData.practiceQuestions)) return [];
    var prefix = assetPrefix !== undefined ? assetPrefix : '../sst_chapters/';
    var letters = ['a', 'b', 'c', 'd'];

    // Collect learnCard diagrams so diagram-relevant questions receive inline visuals automatically
    var diagrams = [];
    if (Array.isArray(chapterData.learnCards)) {
      for (var lc = 0; lc < chapterData.learnCards.length; lc++) {
        var card = chapterData.learnCards[lc];
        var list = Array.isArray(card.diagrams) ? card.diagrams : [];
        for (var di = 0; di < list.length; di++) {
          if (list[di] && list[di].image && isSafeLocalRef(list[di].image)) {
            diagrams.push({
              image: list[di].image,
              caption: stripHtml(list[di].caption || card.title || 'Chapter diagram'),
              keywords: stripHtml((list[di].caption || '') + ' ' + (card.title || '')).toLowerCase()
            });
          }
        }
      }
    }

    function matchDiagramForQuestion(q) {
      if (q.image) return normalizeVisual(q, { assetPrefix: prefix });
      if (!diagrams.length) return null;
      var hay = stripHtml(q.prompt || '').toLowerCase();
      var stemTokens = hay.replace(/[^a-z0-9\s]/g, ' ').split(/\s+/).filter(function(w) { return w.length >= 4; });
      for (var dIdx = 0; dIdx < diagrams.length; dIdx++) {
        var dg = diagrams[dIdx];
        for (var t = 0; t < stemTokens.length; t++) {
          if (stemTokens[t] === 'greenland' || stemTokens[t] === 'people' || stemTokens[t] === 'called' || stemTokens[t] === 'which' || stemTokens[t] === 'where') continue;
          if (dg.keywords.indexOf(stemTokens[t]) !== -1) {
            return normalizeVisual({
              id: q.id,
              image: dg.image,
              caption: scrubExpectedFromDescription(dg.caption, (q.acceptableAnswers && q.acceptableAnswers[0]) || ''),
              visualDescription: scrubExpectedFromDescription(dg.caption, (q.acceptableAnswers && q.acceptableAnswers[0]) || '')
            }, { assetPrefix: prefix });
          }
        }
      }
      return null;
    }

    var out = [];
    for (var i = 0; i < chapterData.practiceQuestions.length; i++) {
      var q = chapterData.practiceQuestions[i];
      var visual = matchDiagramForQuestion(q);

      if (q.type === 'blank') {
        var acc = Array.isArray(q.acceptableAnswers) ? q.acceptableAnswers.slice() : [];
        var exp = acc[0] || '';
        out.push({
          id: q.id || ('sst_b_' + i),
          prompt: stripHtml(q.prompt),
          spokenPrompt: stripHtml(q.prompt).replace(/_{2,}/g, 'blank'),
          lang: 'en-IN',
          type: 'closed',
          accepted: acc,
          expected: exp,
          explanation: stripHtml(q.explanation || ''),
          hint: stripHtml(q.hint || q.thinkingClue || q.explanation || ''),
          rubric: stripHtml(q.explanation || ''),
          visual: visual
        });
      } else if (q.type === 'tf') {
        var isTrue = Boolean(q.isTrue);
        var expTf = isTrue ? 'True' : 'False';
        var accTf = isTrue ? ['true', 'yes', 'correct', 'right'] : ['false', 'no', 'wrong', 'incorrect'];
        out.push({
          id: q.id || ('sst_tf_' + i),
          prompt: 'True or False: ' + stripHtml(q.prompt),
          spokenPrompt: 'True or False: ' + stripHtml(q.prompt),
          lang: 'en-IN',
          type: 'closed',
          options: ['True', 'False'],
          requiresOptions: false,
          accepted: accTf,
          expected: expTf,
          explanation: stripHtml(q.correction || q.explanation || ''),
          hint: stripHtml(q.hint || q.thinkingClue || 'Think carefully if every detail of this statement is accurate.'),
          rubric: stripHtml(q.correction || q.explanation || ''),
          visual: visual
        });
      } else if (q.type === 'mcq') {
        var opts = Array.isArray(q.options) ? q.options.slice() : [];
        var ans = typeof q.correct === 'number' ? q.correct : 0;
        var expMcq = opts[ans] || '';
        var accMcq = expMcq ? [expMcq] : [];
        if (letters[ans]) accMcq.push(letters[ans], 'option ' + letters[ans], 'choice ' + letters[ans]);
        out.push({
          id: q.id || ('sst_mcq_' + i),
          prompt: stripHtml(q.prompt),
          spokenPrompt: stripHtml(q.prompt),
          lang: 'en-IN',
          type: 'closed',
          options: opts,
          requiresOptions: isChoiceRequiredQuestion(q.prompt, opts),
          accepted: accMcq,
          expected: expMcq,
          explanation: stripHtml(q.explanation || ''),
          hint: stripHtml(q.hint || q.thinkingClue || q.explanation || ''),
          rubric: stripHtml(q.explanation || ''),
          visual: visual
        });
      } else if (q.type === 'match' && Array.isArray(q.pairs)) {
        for (var p = 0; p < q.pairs.length; p++) {
          var pair = q.pairs[p];
          if (!pair || !pair.left || !pair.right) continue;
          var matchPrompt = 'In "' + stripHtml(chapterData.title || 'this chapter') + '", what does "' + stripHtml(pair.left) + '" mean or stand for?';
          out.push({
            id: (q.id || ('sst_m_' + i)) + '_p' + p,
            prompt: matchPrompt,
            spokenPrompt: matchPrompt,
            lang: 'en-IN',
            type: 'open',
            accepted: [stripHtml(pair.right)],
            expected: stripHtml(pair.right),
            explanation: stripHtml(pair.left + ': ' + pair.right),
            hint: stripHtml(q.prompt || 'Explain in one short sentence.'),
            rubric: stripHtml(pair.right),
            visual: visual
          });
        }
      } else if (q.type === 'short' || q.type === 'long') {
        var keyPts = Array.isArray(q.keyPoints) ? q.keyPoints.map(stripHtml) : [];
        var pillarTexts = Array.isArray(q.pillars)
          ? q.pillars.map(function(pl) { return stripHtml(pl.title + ' (' + (pl.keywords || []).join(', ') + ')'); })
          : [];
        var rubricStr = keyPts.concat(pillarTexts).join(' | ');
        var modelTxt = stripHtml(q.modelAnswer || keyPts.join(' '));
        out.push({
          id: q.id || ('sst_open_' + i),
          prompt: stripHtml(q.prompt),
          spokenPrompt: stripHtml(q.prompt),
          lang: 'en-IN',
          type: 'open',
          accepted: [],
          expected: modelTxt || rubricStr,
          explanation: modelTxt || rubricStr,
          hint: stripHtml(q.thinkingClue || (q.pillars && q.pillars[0] && q.pillars[0].prompt) || 'Explain the main reason in 1–2 sentences.'),
          rubric: rubricStr || modelTxt,
          visual: visual
        });
      }
    }

    return out;
  }

  /**
   * Build sanitized, label-stripped inline SVG visual challenge for Social Science Maps
   */
  function adaptMapQuestion(mapSpec, targetRegion) {
    if (!mapSpec || !targetRegion || !Array.isArray(mapSpec.regions)) return null;
    var targetId = String(targetRegion.id || '');
    var targetName = stripHtml(targetRegion.name || '');
    var dir = stripHtml(targetRegion.direction || '');
    var info = stripHtml(targetRegion.info || '');
    var viewBox = escapeAttr(mapSpec.viewBox || '0 0 800 500');

    var svgPaths = [];
    for (var i = 0; i < mapSpec.regions.length; i++) {
      var reg = mapSpec.regions[i];
      if (!reg || !reg.path) continue;
      var isBg = Boolean(reg.isBackground || reg.isContinent);
      var isTarget = String(reg.id) === targetId;
      var fill = isTarget ? '#f59e0b' : (isBg ? '#1e293b' : '#334155');
      var stroke = isTarget ? '#fef08a' : (isBg ? '#475569' : '#64748b');
      var strokeWidth = isTarget ? '3.5' : '1.2';
      svgPaths.push(
        '<path d="' + escapeAttr(reg.path) + '" fill="' + fill + '" stroke="' + stroke + '" stroke-width="' + strokeWidth + '" />'
      );
    }

    var safeSvg = sanitizeSvg(
      '<svg viewBox="' + viewBox + '" width="100%" height="100%" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Highlighted region on map">' +
        '<rect width="100%" height="100%" fill="#0f172a" rx="8" />' +
        svgPaths.join('') +
      '</svg>'
    );

    var safeDesc = 'Outline map of ' + stripHtml(mapSpec.title || 'the region') +
      ' with one highlighted target area' +
      (dir ? (' located toward the ' + dir + ' side') : '') + '. No text labels are shown on the map.';
    var clueInfo = scrubExpectedFromDescription(info, targetName);
    var promptText = 'Look at the highlighted area on the ' + stripHtml(mapSpec.title || 'map') + '. Which place or region is highlighted?';

    return {
      id: 'map_' + (mapSpec.id || 'region') + '_' + targetId,
      prompt: promptText,
      spokenPrompt: promptText,
      lang: 'en-IN',
      type: 'closed',
      accepted: [targetName],
      expected: targetName,
      explanation: stripHtml(targetName + (info ? (': ' + info) : '')),
      hint: stripHtml((dir ? ('Direction clue: look to the ' + dir + '. ') : '') + clueInfo),
      rubric: stripHtml(targetName + (info ? (' — ' + info) : '')),
      visual: {
        id: 'vis_map_' + (mapSpec.id || 'm') + '_' + targetId,
        kind: 'svg',
        ref: safeSvg,
        alt: 'Highlighted map region on ' + stripHtml(mapSpec.title || 'map'),
        description: safeDesc
      }
    };
  }

  /**
   * Adapter for Hindi Vyakaran Chitra Varnan (6 Picture Description scenes)
   */
  function adaptHindiChitraScenes(scenesData, assetPrefix) {
    if (!Array.isArray(scenesData)) return [];
    var prefix = assetPrefix !== undefined ? assetPrefix : '../hindi_vyakaran/';
    var out = [];

    for (var i = 0; i < scenesData.length; i++) {
      var sc = scenesData[i];
      if (!sc) continue;
      var hotspotLabels = Array.isArray(sc.hotspots)
        ? sc.hotspots.map(function(h) { return stripHtml(h.title || h.label || h.word || ''); }).filter(Boolean)
        : [];

      var modelParagraph = '';
      var stepSentences = [];
      if (sc.modelAnswer && typeof sc.modelAnswer === 'object' && !Array.isArray(sc.modelAnswer)) {
        modelParagraph = stripHtml(sc.modelAnswer.fullParagraphHi || '');
        if (Array.isArray(sc.modelAnswer.steps)) {
          stepSentences = sc.modelAnswer.steps.map(function(st) { return stripHtml(st.hi || ''); }).filter(Boolean);
        }
      } else if (Array.isArray(sc.modelAnswer)) {
        stepSentences = sc.modelAnswer.map(stripHtml).filter(Boolean);
        modelParagraph = stepSentences.slice(0, 3).join(' ');
      } else if (typeof sc.modelAnswer === 'string') {
        modelParagraph = stripHtml(sc.modelAnswer);
      }

      var desc = 'इस चित्र वर्णन दृश्य (' + stripHtml(sc.title || '') + ') में दिखने वाले मुख्य तत्व: ' +
        (hotspotLabels.length ? hotspotLabels.join(', ') : stripHtml(sc.subtitle || ''));
      var vis = normalizeVisual({
        id: sc.id || ('chitra_' + i),
        realImage: sc.realImage || '',
        svg: sc.svg || '',
        title: sc.title || '',
        visualDescription: desc
      }, { assetPrefix: prefix });

      var summaryText = modelParagraph || stepSentences.slice(0, 3).join(' ') || stripHtml(sc.subtitle || '');
      var promptHi = 'इस चित्र ("' + stripHtml(sc.title || 'चित्र वर्णन') + '") को ध्यान से देखो और अपने शब्दों में 2 से 3 छोटे हिंदी वाक्यों में बताओ कि चित्र में क्या दिख रहा है।';
      out.push({
        id: 'chitra_scene_' + (sc.id || i),
        prompt: promptHi,
        spokenPrompt: promptHi,
        lang: 'hi-IN',
        type: 'open',
        accepted: hotspotLabels,
        expected: summaryText,
        explanation: summaryText,
        hint: hotspotLabels.length ? ('संकेत: चित्र में ' + hotspotLabels.slice(0, 3).join(', ') + ' को देखो और वाक्य बनाओ।') : stripHtml(sc.subtitle || ''),
        rubric: '5-Step Chitra Varnan (' + hotspotLabels.join(', ') + '). Sample: ' + (stepSentences.length ? stepSentences.join(' ') : summaryText),
        visual: vis
      });
    }

    return out;
  }

  /**
   * Render safe inline visual card HTML for Conversation UI (tap-to-enlarge + optional Photo/SVG switch)
   */
  function renderVisualCardHtml(visual) {
    if (!visual) return '';
    if (visual.kind === 'image' && isSafeLocalRef(visual.ref)) {
      var modeToggleHtml = visual.altSvg
        ? '<button type="button" class="conv-visual-mode-toggle" data-mode="photo" aria-label="Switch Photo or Cartoon">🎨 Cartoon / Photo</button>'
        : '';
      var altSvgBox = visual.altSvg
        ? '<div class="conv-visual-alt-svg" style="display:none;">' + sanitizeSvg(visual.altSvg) + '</div>'
        : '';
      return (
        '<div class="conv-visual-card" data-visual-id="' + escapeAttr(visual.id) + '">' +
          modeToggleHtml +
          '<button type="button" class="conv-visual-tap" data-enlarge-kind="image" data-enlarge-ref="' + escapeAttr(visual.ref) + '" data-enlarge-alt="' + escapeAttr(visual.alt) + '" aria-label="Tap to enlarge picture">' +
            '<img src="' + escapeAttr(visual.ref) + '" alt="' + escapeAttr(visual.alt) + '" class="conv-visual-img" loading="eager" decoding="async" />' +
            altSvgBox +
            '<span class="conv-visual-zoom-hint">🔍 Tap to enlarge</span>' +
          '</button>' +
        '</div>'
      );
    }

    if (visual.kind === 'custom') {
      return (
        '<div class="conv-visual-card conv-visual-custom" data-visual-id="' + escapeAttr(visual.id) + '">' +
          '<div class="conv-visual-badge">' + escapeAttr(visual.badge || '🖼️') + '</div>' +
          '<div class="conv-visual-caption">' + escapeAttr(visual.alt || '') + '</div>' +
        '</div>'
      );
    }

    if (visual.kind === 'svg') {
      return (
        '<div class="conv-visual-card conv-visual-svg" data-visual-id="' + escapeAttr(visual.id) + '">' +
          '<button type="button" class="conv-visual-tap" data-enlarge-kind="svg" data-enlarge-alt="' + escapeAttr(visual.alt || 'Diagram') + '" aria-label="Tap to enlarge diagram">' +
            sanitizeSvg(visual.ref) +
            '<span class="conv-visual-zoom-hint">🔍 Tap to enlarge</span>' +
          '</button>' +
        '</div>'
      );
    }

    return '';
  }

  var VisualAdapter = {
    isSafeLocalRef: isSafeLocalRef,
    isChoiceRequiredQuestion: isChoiceRequiredQuestion,
    normalizeVisual: normalizeVisual,
    adaptGKPictureRounds: adaptGKPictureRounds,
    adaptScienceQuestions: adaptScienceQuestions,
    adaptSSTQuestions: adaptSSTQuestions,
    adaptMapQuestion: adaptMapQuestion,
    adaptHindiChitraScenes: adaptHindiChitraScenes,
    renderVisualCardHtml: renderVisualCardHtml
  };

  root.VisualAdapter = VisualAdapter;
  if (typeof module !== 'undefined' && module.exports) {
    module.exports = VisualAdapter;
  }

})(typeof window !== 'undefined' ? window : globalThis);
