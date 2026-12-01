#!/usr/bin/env python3
"""
tests/test_visual_adapter.py — Tests for Visual Question Adapter & Reference Picture Rounds (Phase C)
====================================================================================================
"""

import unittest
import subprocess
import tempfile
from pathlib import Path

PROJECT_ROOT = Path(__file__).resolve().parent.parent
JSC_BIN = Path('/System/Library/Frameworks/JavaScriptCore.framework/Versions/Current/Helpers/jsc')

MOCK_JS = """
var window = this;
var document = { createElement: function(){ return {}; }, getElementById: function(){ return null; }, addEventListener: function(){} };
var localStorage = { getItem: function(){ return null; }, setItem: function(){}, removeItem: function(){} };
var console = { log: function(){}, warn: function(){}, error: function(){} };
window.localStorage = localStorage;
"""


def run_jsc(source_files, test_script):
    f1 = tempfile.NamedTemporaryFile(suffix='_mock.js', mode='w', delete=False)
    f1.write(MOCK_JS)
    f1.close()

    f2 = tempfile.NamedTemporaryFile(suffix='_test.js', mode='w', delete=False)
    f2.write(test_script)
    f2.close()

    cmd = [str(JSC_BIN), f1.name] + [str(f) for f in source_files] + [f2.name]
    res = subprocess.run(cmd, capture_output=True, text=True)

    Path(f1.name).unlink(missing_ok=True)
    Path(f2.name).unlink(missing_ok=True)
    return res


class TestVisualAdapter(unittest.TestCase):

    def setUp(self):
        self.adapter_file = PROJECT_ROOT / 'shared' / 'js' / 'visual-adapter.js'
        self.grader_file = PROJECT_ROOT / 'shared' / 'js' / 'grader.js'
        self.llm_file = PROJECT_ROOT / 'shared' / 'js' / 'llm-providers.js'
        self.conv_file = PROJECT_ROOT / 'shared' / 'js' / 'conversation.js'
        self.gk_data = PROJECT_ROOT / 'general_knowledge' / 'data.js'
        self.sci_l2 = PROJECT_ROOT / 'science' / 'data' / 'chapter_l2_animals.js'

    def test_rejects_external_visual_urls(self):
        """External http/https/protocol-relative visual URLs must always be rejected."""
        test_script = """
        if (typeof VisualAdapter === 'undefined') throw new Error('VisualAdapter not defined');

        var bad1 = VisualAdapter.normalizeVisual({ id: 'q1', image: 'https://example.com/pic.png', body: 'Look' });
        if (bad1 !== null) throw new Error('Accepted https URL!');

        var bad2 = VisualAdapter.normalizeVisual({ id: 'q2', visual: { id: 'v2', kind: 'image', ref: '//evil.com/a.png', alt: 'x', description: 'y' } });
        if (bad2 !== null) throw new Error('Accepted protocol-relative URL!');

        var bad3 = VisualAdapter.normalizeVisual({ id: 'q3', visual: { id: 'v3', kind: 'image', ref: 'javascript:alert(1)', alt: 'x', description: 'y' } });
        if (bad3 !== null) throw new Error('Accepted javascript: URI!');

        print('EXTERNAL_URL_REJECTED_OK');
        """
        res = run_jsc([self.adapter_file], test_script)
        self.assertIn("EXTERNAL_URL_REJECTED_OK", res.stdout, f"Failed:\n{res.stdout}\n{res.stderr}")

    def test_gk_picture_rounds_reference_end_to_end(self):
        """Reference implementation: all 12 GK pictureQuizzes adapt end-to-end into Conversation items with visuals."""
        test_script = """
        if (typeof VisualAdapter === 'undefined') throw new Error('VisualAdapter not defined');
        if (typeof GK_DATA === 'undefined') throw new Error('GK_DATA not loaded');
        if (typeof ConversationEngine === 'undefined') throw new Error('ConversationEngine not loaded');

        var months = ['june', 'jul', 'aug'];
        var totalAdapted = 0;
        for (var i = 0; i < months.length; i++) {
            var items = VisualAdapter.adaptGKPictureRounds(GK_DATA, months[i]);
            if (items.length !== 4) throw new Error('Expected 4 GK picture items for ' + months[i] + ', got ' + items.length);
            for (var j = 0; j < items.length; j++) {
                var it = items[j];
                if (!it.id || !it.prompt || !it.expected || !it.explanation) {
                    throw new Error('Missing core item fields: ' + JSON.stringify(it));
                }
                if (!it.visual || !it.visual.id || !it.visual.kind || !it.visual.ref || !it.visual.alt || !it.visual.description) {
                    throw new Error('Missing visual contract fields: ' + JSON.stringify(it.visual));
                }
                // Guard check: honoring own visual id, ignoring other ids
                if (!ConversationEngine.resolveVisualReference(it.visual.id, it)) {
                    throw new Error('Own visual ID rejected: ' + it.visual.id);
                }
                if (ConversationEngine.resolveVisualReference('vis_some_other_id', it) !== null) {
                    throw new Error('Foreign visual ID was NOT ignored!');
                }
                // Build prompt and ensure description is sent to LLM
                var built = ConversationEngine.buildConversationMessages({
                    item: it,
                    engineState: { itemNumber: 1, totalItems: 4, attempts: 1 },
                    history: [],
                    transcript: 'Great Pacific Garbage Patch'
                });
                var uPrompt = built.messages[built.messages.length - 1].content;
                if (uPrompt.indexOf(it.visual.description) === -1) {
                    throw new Error('Visual description missing from LLM prompt');
                }
                totalAdapted++;
            }
        }
        if (totalAdapted !== 12) throw new Error('Expected 12 GK picture items total, got ' + totalAdapted);
        print('GK_PICTURE_REFERENCE_OK');
        """
        res = run_jsc([self.grader_file, self.llm_file, self.conv_file, self.adapter_file, self.gk_data], test_script)
        self.assertIn("GK_PICTURE_REFERENCE_OK", res.stdout, f"Failed:\n{res.stdout}\n{res.stderr}")

    def test_science_visual_questions_generic_adapter(self):
        """Generic schema adapter handles Science image questions cleanly."""
        test_script = """
        if (typeof VisualAdapter === 'undefined') throw new Error('VisualAdapter not defined');
        if (typeof CHAPTER_L2_ANIMALS === 'undefined') throw new Error('CHAPTER_L2_ANIMALS not loaded');

        var items = VisualAdapter.adaptScienceQuestions(CHAPTER_L2_ANIMALS, '../science/');
        var visualItems = items.filter(function(it) { return !!it.visual; });
        if (visualItems.length !== 5) {
            throw new Error('Expected 5 visual items in Science L2 Animals, got ' + visualItems.length);
        }
        var jaw = visualItems[0];
        if (jaw.visual.kind !== 'image' || jaw.visual.ref.indexOf('../science/images/') !== 0) {
            throw new Error('Unexpected Science image ref: ' + JSON.stringify(jaw.visual));
        }
        if (!jaw.visual.description || jaw.visual.description.length < 10) {
            throw new Error('Science visual missing plain text description');
        }
        print('SCIENCE_VISUAL_ADAPTER_OK');
        """
        res = run_jsc([self.adapter_file, self.sci_l2], test_script)
        self.assertIn("SCIENCE_VISUAL_ADAPTER_OK", res.stdout, f"Failed:\n{res.stdout}\n{res.stderr}")


if __name__ == '__main__':
    unittest.main()
