# Community 103

> 24 nodes

## Key Concepts

- **tempfile** (20 connections)
- **TestConversationEngine** (11 connections) — `tests/test_conversation.py`
- **run_jsc_simulation()** (11 connections) — `tests/test_conversation.py`
- **test_conversation.py** (7 connections) — `tests/test_conversation.py`
- **.test_conversation_settings_and_transcript_opt_in()** (3 connections) — `tests/test_conversation.py`
- **.test_engine_loop_halfduplex_mute_verbatim_requeue_wrapup()** (3 connections) — `tests/test_conversation.py`
- **.test_intent_matcher_english_and_hinglish()** (3 connections) — `tests/test_conversation.py`
- **.test_llm_sse_parsing_and_stream_turn_contract()** (3 connections) — `tests/test_conversation.py`
- **.test_options_speaking_requires_options_and_policy()** (3 connections) — `tests/test_conversation.py`
- **.test_prompt_builder_window_injection_and_visual_guard()** (3 connections) — `tests/test_conversation.py`
- **.test_state_transitions_explicit_and_illegal()** (3 connections) — `tests/test_conversation.py`
- **.test_stream_turn_parser_and_sentence_chunker()** (3 connections) — `tests/test_conversation.py`
- **.test_english_grammar_conversation_hook_contract()** (2 connections) — `tests/test_conversation.py`
- **.setUp()** (1 connections) — `tests/test_conversation.py`
- **Verify state transition table allows valid transitions and rejects illegal ones.** (1 connections) — `tests/test_conversation.py`
- **Verify local voice intent matcher catches English and Hinglish commands before…** (1 connections) — `tests/test_conversation.py`
- **tests/test_conversation.py — Unit & Simulation Tests for Conversation Engine…** (1 connections) — `tests/test_conversation.py`
- **Verify VERDICT/SAY streaming parser handles partial tokens, malformed text, and…** (1 connections) — `tests/test_conversation.py`
- **Verify context window truncation (<=4 turns), injection defense, and visual ID…** (1 connections) — `tests/test_conversation.py`
- **Simulate full conversation turns with fake TTS/STT/LLM/clock verifying…** (1 connections) — `tests/test_conversation.py`
- **Verify LLMProviders exports streamTurn and parses Anthropic/OpenAI/Gemini SSE…** (1 connections) — `tests/test_conversation.py`
- **Phase D: Verify conversation defaults, keepTranscriptForParent=false, and…** (1 connections) — `tests/test_conversation.py`
- **Phase D: Verify English Grammar exposes getConversationItems(topicId) &…** (1 connections) — `tests/test_conversation.py`
- **Verify sentence-choice items speak options upfront, and on_demand vs off policy…** (1 connections) — `tests/test_conversation.py`

## Relationships

- [Community 29](Community_29.md) (9 shared connections)
- [Community 49](Community_49.md) (2 shared connections)
- [Community 119](Community_119.md) (2 shared connections)
- [Community 86](Community_86.md) (2 shared connections)
- [Community 130](Community_130.md) (2 shared connections)
- [Community 112](Community_112.md) (1 shared connections)
- [Community 73](Community_73.md) (1 shared connections)
- [Community 120](Community_120.md) (1 shared connections)
- [Community 110](Community_110.md) (1 shared connections)
- [Community 91](Community_91.md) (1 shared connections)

## Source Files

- `tests/test_conversation.py`

## Audit Trail

- EXTRACTED: 54 (100%)
- INFERRED: 0 (0%)
- AMBIGUOUS: 0 (0%)

---

*Part of the graphify knowledge wiki. See [index](index.md) to navigate.*