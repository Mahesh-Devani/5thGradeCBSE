# Community 91

> 35 nodes

## Key Concepts

- **TestVoiceGrader** (18 connections) — `tests/test_voice_grader.py`
- **run_jsc_simulation()** (18 connections) — `tests/test_voice_grader.py`
- **.test_api_keys_isolated_from_export_and_sync()** (3 connections) — `tests/test_voice_grader.py`
- **.test_fuzzy_match_on_long_answers()** (3 connections) — `tests/test_voice_grader.py`
- **.test_grade_closed_exact_and_token_match()** (3 connections) — `tests/test_voice_grader.py`
- **.test_hindi_normalizer_and_devanagari_matcher()** (3 connections) — `tests/test_voice_grader.py`
- **.test_homophone_and_grammar_mishearing_guards()** (3 connections) — `tests/test_voice_grader.py`
- **.test_llm_error_message_formatting()** (3 connections) — `tests/test_voice_grader.py`
- **.test_llm_prompt_generation_and_injection_defense()** (3 connections) — `tests/test_voice_grader.py`
- **.test_llm_response_parsing_and_sanitization()** (3 connections) — `tests/test_voice_grader.py`
- **.test_llm_settings_and_key_storage()** (3 connections) — `tests/test_voice_grader.py`
- **.test_normalize_basic_and_fillers()** (3 connections) — `tests/test_voice_grader.py`
- **.test_normalize_spoken_numbers()** (3 connections) — `tests/test_voice_grader.py`
- **.test_ollama_provider_urls_tokens_and_mock_calls()** (3 connections) — `tests/test_voice_grader.py`
- **.test_strictness_on_short_answers()** (3 connections) — `tests/test_voice_grader.py`
- **.test_tts_source_and_voice_preferences_persist()** (3 connections) — `tests/test_voice_grader.py`
- **.test_word_order_preserved_in_multiword_answers()** (3 connections) — `tests/test_voice_grader.py`
- **.test_webllm_vendored_and_origin_note()** (2 connections) — `tests/test_voice_grader.py`
- **.setUp()** (1 connections) — `tests/test_voice_grader.py`
- **Verify exact and token matches return correct with score 1.0.** (1 connections) — `tests/test_voice_grader.py`
- **Verify zero fuzzy tolerance on short answers (<= 3 chars). Never mark 'a' for…** (1 connections) — `tests/test_voice_grader.py`
- **Verify reasonable fuzzy tolerance for longer phrases with minor mishearings.** (1 connections) — `tests/test_voice_grader.py`
- **Phase 0.2: Multi-word grammar answers must preserve word order ('had eaten' !=…** (1 connections) — `tests/test_voice_grader.py`
- **Phase 0.3: Wrong grammar forms and STT homophones must NOT pass fuzzy threshold.** (1 connections) — `tests/test_voice_grader.py`
- **Phase 0.1 & 0.4: WebLLM is vendored locally (no unpinned esm.run) and origin…** (1 connections) — `tests/test_voice_grader.py`
- *... and 10 more nodes in this community*

## Relationships

- [Community 29](Community_29.md) (2 shared connections)
- [Community 103](Community_103.md) (1 shared connections)
- [Community 49](Community_49.md) (1 shared connections)

## Source Files

- `tests/test_voice_grader.py`

## Audit Trail

- EXTRACTED: 52 (100%)
- INFERRED: 0 (0%)
- AMBIGUOUS: 0 (0%)

---

*Part of the graphify knowledge wiki. See [index](index.md) to navigate.*