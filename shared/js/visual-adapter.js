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

    // 2. Science / SST standard `image` path (or Chitra Varnan `realImage`)
    var imgRef = rawItem.image || rawItem.realImage || '';
    if (imgRef) {
      if (!isSafeLocalRef(imgRef)) return null;
      var safePath = prefixAsset(imgRef.trim(), assetPrefix);
      var promptCue = stripHtml(rawItem.visualDescription || rawItem.caption || rawItem.imageAlt || rawItem.subtitle || rawItem.body || rawItem.question || rawItem.title || 'Science illustration');
      return {
        id: fallbackId,
        kind: 'image',
        ref: safePath,
        alt: stripHtml(rawItem.imageAlt || rawItem.caption || rawItem.title || ('Illustration for ' + (rawItem.id || 'question'))),
        description: promptCue
      };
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
        var options = Array.isArray(q.options) ? q.options : [];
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
    var out = [];

    for (var i = 0; i < chapterData.questions.length; i++) {
      var q = chapterData.questions[i];
      var options = Array.isArray(q.options) ? q.options : [];
      var ansIdx = typeof q.correct === 'number' ? q.correct : 0;
      var expected = options[ansIdx] || '';
      var letter = letters[ansIdx] || '';
      var accepted = expected ? [expected] : [];
      if (letter) {
        accepted.push(letter, 'option ' + letter, 'choice ' + letter);
      }

      var rawPrompt = q.body || q.question || '';
      var visual = normalizeVisual(q, { assetPrefix: assetPrefix || '../science/' });

      out.push({
        id: q.id || ('sci_q_' + i),
        prompt: stripHtml(rawPrompt),
        spokenPrompt: stripHtml(rawPrompt).replace(/_{2,}/g, 'blank'),
        lang: 'en-IN',
        type: options.length > 0 ? 'closed' : 'open',
        accepted: accepted,
        expected: expected,
        explanation: stripHtml(q.explanation || ''),
        hint: stripHtml(q.takeaway || q.metacognitiveClue || q.explanation || ''),
        rubric: stripHtml(q.explanation || ''),
        visual: visual
      });
    }

    return out;
  }

  /**
   * Render safe inline visual card HTML for Conversation UI (tap-to-enlarge)
   */
  function renderVisualCardHtml(visual) {
    if (!visual) return '';
    if (visual.kind === 'image' && isSafeLocalRef(visual.ref)) {
      return (
        '<div class="conv-visual-card" data-visual-id="' + escapeAttr(visual.id) + '">' +
          '<button type="button" class="conv-visual-tap" data-enlarge-ref="' + escapeAttr(visual.ref) + '" data-enlarge-alt="' + escapeAttr(visual.alt) + '" aria-label="Tap to enlarge picture">' +
            '<img src="' + escapeAttr(visual.ref) + '" alt="' + escapeAttr(visual.alt) + '" class="conv-visual-img" loading="lazy" />' +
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
          sanitizeSvg(visual.ref) +
        '</div>'
      );
    }

    return '';
  }

  var VisualAdapter = {
    isSafeLocalRef: isSafeLocalRef,
    normalizeVisual: normalizeVisual,
    adaptGKPictureRounds: adaptGKPictureRounds,
    adaptScienceQuestions: adaptScienceQuestions,
    renderVisualCardHtml: renderVisualCardHtml
  };

  root.VisualAdapter = VisualAdapter;
  if (typeof module !== 'undefined' && module.exports) {
    module.exports = VisualAdapter;
  }

})(typeof window !== 'undefined' ? window : globalThis);
