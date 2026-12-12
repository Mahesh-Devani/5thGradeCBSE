# Graph Report - 5thGradeCBSE  (2026-12-12)

## Corpus Check
- 100 files · ~1,153,620 words
- Verdict: corpus is large enough that graph structure adds value.
- Unclassified: 11 file(s) not represented in the graph (top: .css 9, (none) 1, .webmanifest 1)

## Summary
- 2407 nodes · 5322 edges · 141 communities (99 shown, 42 thin omitted)
- Extraction: 94% EXTRACTED · 6% INFERRED · 0% AMBIGUOUS · INFERRED: 339 edges (avg confidence: 0.85)
- Token cost: 0 input · 0 output

## Graph Freshness
- Built from commit: `87e00973`
- Run `git rev-parse HEAD` and compare to check if the graph is stale.
- Run `graphify update .` after code changes (no API cost).

## Community Hubs (Navigation)
- HindiLearningApp
- science/app.js
- SSTApp
- maths/app.js
- social_sicence_maps/app.js
- english_grammer/app.js
- general_knowledge/app.js
- render
- 4. Mini-App Specifications
- 🔢 Mathematics Master — Class 5 CBSE Learning Hub
- check-invariants.py
- playClickSound
- renderPracticeView
- 🤖 AGENTS.md — Hindi Vyakaran & Rachna Guidelines
- initProfilesUI
- 📐 Data Schemas & Contracts — 5thGradeCBSE
- 📱 Multi-Platform App Distribution Roadmap — 5thGradeCBSE
- google-drive-sync.js
- solvers.js
- 🇮🇳 हिंदी व्याकरण व रचना — Class 5 CBSE Learning Hub
- storage.js
- TestArchitecturalInvariants
- tables_lab.js
- profile.js
- 🗺️ SST Map Master — Class 5 CBSE Practice
- qQ
- web-llm-0.2.89.mjs
- subprocess
- auth.js
- AGENTS.md — AI Agent Memory & Operational Guidelines
- 🎮 Interactive Modes & Pedagogical Pillars
- topic4_patterns.js
- topic5_geometry.js
- 📚 5th Grade CBSE — Interactive Learning Hub
- 🤖 Agent Guidelines — English Grammar Master
- Key Improvements
- 📝 English Grammar Master — Class 5 CBSE
- topic3_expressions.js
- 🌍 SST Chapters Practice — Class 5 CBSE
- topic8_area.js
- 🤖 Agent Guidelines — Science Master (Class 5 CBSE)
- 🤖 SST Chapters Practice — Agent Guidelines
- fractions_lab.js
- 🔬 Science Master — Class 5 CBSE (EVS Curriculum)
- SD
- renderWorksheetViewRevision
- ollama_bridge.py
- initDrawer
- topic1_hcf_lcm.js
- topic2_divisibility.js
- topic_revision.js
- speech.js
- topic9_volume.js
- pwa.js
- sound.js
- data.js
- topic_fractions.js
- topic_tables.js
- sw.js
- chapter_l11_rocks.js
- chapter_l13_matter.js
- chapter_l2_animals.js
- chapter_l3_skeletal.js
- chapter_l4_nervous.js
- chapter_l5_health.js
- chapter_l7_air_water.js
- milestones.js
- run_jsc_simulation
- getFilteredPracticeQuestions
- UN
- chapter_l17_revolt1857.js
- chapter_l18_struggle.js
- chapter_l19_freedom.js
- chapter_l20_government.js
- chapter_l5_drc.js
- chapter_l6_greenland.js
- chapter_l7_saudi.js
- sst_chapters/data/milestones.js
- N
- IQ
- Q
- createEngine
- IG
- run_jsc_simulation
- z
- llm-providers.js
- gG
- OG
- iQ
- createAudioController
- z
- Yg
- F
- YN
- fw
- tempfile
- saveActiveState
- Nw
- GB
- .postMessage
- 🎯 Pedagogical Deep Dive: Topic 7 (Fractions Master)
- NG
- run_jsc
- visual-adapter.js
- run_jsc
- 📐 Pedagogical Deep Dive: Topic 5 (Geometry, Shapes & Angles)
- OB
- Q
- Yw
- voice.js
- A
- test_subject_voice_hooks.py
- create_bridge_server
- mD
- Dw
- BQ
- 7. Voice Q&A & Pluggable AI Architecture
- 5. Developer Recipes & Extension Guides
- D. Mathematics Mini-App (`/maths/`)
- open
- build_app.py
- 🏛️ Technical Architecture & Developer Guide
- classic-voice.js
- grader.js
- C. हिंदी व्याकरण व रचना (`/hindi_vyakaran/`)
- renderTranslatorModule
- ti
- E. Social Science (SST) Chapters Practice Mini-App (`/sst_chapters/`)
- FakeOllamaHandler
- TestOllamaBridge
- A. English Grammar Master (`/english_grammer/`)
- renderPuzzleBoard
- oo

## God Nodes (most connected - your core abstractions)
1. `z()` - 179 edges
2. `OG()` - 100 edges
3. `iQ` - 92 edges
4. `gG()` - 81 edges
5. `HindiLearningApp` - 70 edges
6. `SD()` - 45 edges
7. `UN()` - 42 edges
8. `IQ()` - 41 edges
9. `SSTApp` - 37 edges
10. `playClickSound()` - 35 edges

## Surprising Connections (you probably didn't know these)
- `7. Architectural Invariant Verifier & Pre-Commit Regressions (MANDATORY)` --references--> `setStars()`  [INFERRED]
  AGENTS.md → english_grammer/app.js
- `📌 1. Project Overview` --references--> `HindiLearningApp`  [INFERRED]
  hindi_vyakaran/AGENTS.md → hindi_vyakaran/app.js
- `4. Voice Q&A & Live Conversation Mode` --references--> `renderQuizMode()`  [INFERRED]
  general_knowledge/AGENTS.md → general_knowledge/app.js
- `render()` --indirect_call--> `bA()`  [INFERRED]
  maths/engines/fractions_lab.js → shared/vendor/web-llm-0.2.89.mjs
- `B. Procedural Dynamic Question Generator` --references--> `shuffleOptionsAndGetCorrect()`  [INFERRED]
  maths/AGENTS.md → maths/engines/tables_lab.js

## Import Cycles
- None detected.

## Communities (141 total, 42 thin omitted)

### Community 0 - "HindiLearningApp"
Cohesion: 0.09
Nodes (10): _buildHindiQuizItems(), ConfettiEngine, _convHindiTally, getHindiConversationItems(), getHindiVoiceQuestions(), HindiLearningApp, launchHindiConversationMode(), onHindiConversationResult() (+2 more)

### Community 1 - "science/app.js"
Cohesion: 0.09
Nodes (68): attachGadgetEvents(), attachNervousGadgetEvents(), attachSkeletalGadgetEvents(), AudioController, bindMasteryBannerEvents(), CHAPTERS_DATA, closeMobileSidebar(), ConfettiController (+60 more)

### Community 2 - "SSTApp"
Cohesion: 0.14
Nodes (9): CHAPTERS_DATA, ConfettiEngine, getSSTConversationItems(), getSSTVoiceQuestions(), launchSSTConversationMode(), onSSTConversationResult(), onSSTVoiceResult(), sfx (+1 more)

### Community 3 - "maths/app.js"
Cohesion: 0.07
Nodes (35): MISTAKES_TOPIC_1, MISTAKES_TOPIC_2, MISTAKES_TOPIC_3, MISTAKES_TOPIC_4, MISTAKES_TOPIC_5, populatePrintRevision(), populatePrintTopic1(), populatePrintTopic2() (+27 more)

### Community 4 - "social_sicence_maps/app.js"
Cohesion: 0.09
Nodes (55): applyZoom(), clearTimer(), closeResultsModal(), closeSidebar(), closeWorksheetModal(), _convMapTally, endQuiz(), fireConfetti() (+47 more)

### Community 5 - "english_grammer/app.js"
Cohesion: 0.07
Nodes (67): 1. Core Directives, 2. Front-End Standards & Patterns, 3. Directory Layout & Link Conventions, 4. Verification Workflow for Agents, 5. Architectural References, 6. AI Token Optimization & Context Efficiency (MANDATORY), 7. Architectural Invariant Verifier & Pre-Commit Regressions (MANDATORY), 8. AI Agent Guardrails: Structural Knowledge Graph (Graphify) (+59 more)

### Community 6 - "general_knowledge/app.js"
Cohesion: 0.07
Nodes (55): 1. Content Boundary (MANDATORY), 2. Architecture & File Layout, 3. Storage Schema & Session Restore, 4. Voice Q&A & Live Conversation Mode, 5. Front-End Gotchas & Verification, 🤖 Agent Guidelines — General Knowledge (GK Master), AppState, AudioController (+47 more)

### Community 7 - "render"
Cohesion: 0.12
Nodes (23): renderAnglesProtractorModule(), getAngleType(), render(), renderClockAnglesModule(), render(), renderClueWordsModule(), render(), renderGeomFoundationsModule() (+15 more)

### Community 8 - "4. Mini-App Specifications"
Cohesion: 0.25
Nodes (8): 4. Mini-App Specifications, B. Social Science Maps (`/social_sicence_maps/`), Coordinate System & SVG Engine, Directory Structure, F. Science Master Mini-App (`/science/`), Key Features & Thinking Pillars, State Machine & Storage Keys (`app.js`), Worksheet Print Engine (`@media print`)

### Community 9 - "🔢 Mathematics Master — Class 5 CBSE Learning Hub"
Cohesion: 0.11
Nodes (19): 1. 🧠 HCF vs LCM Detective: Which One To Use When?, 1. 🔲 The 20×20 Commutative Symmetry Fold ($A \times B = B \times A$), 2. 🔨 The Distributive "Split-and-Add Hammer", 2. ⚡ The Mental Estimator: Boundary Deductions, 3. 🕵️ Be the Teacher: Spot the Mistakes (Diagnostic Suite Across All Topics), 3. ➗ Long Division Method for HCF (Successive Division / Euclidean Algorithm), 3. ⚡ The Vedic Base-10 Cross-Addition (Teen × Teen Mental Flash), 4. 🪜 Doubling Ladders & Sanity Rules (+11 more)

### Community 10 - "check-invariants.py"
Cohesion: 0.11
Nodes (15): check_css_brace_balance(), check_git_hygiene_and_compliance(), check_image_asset_integrity(), check_js_syntax_integrity(), check_learn_mode_checkpoints(), check_mobile_drawer_contract(), check_progress_reset_contract(), check_question_schema_integrity() (+7 more)

### Community 11 - "playClickSound"
Cohesion: 0.10
Nodes (23): bindMasteryBannerEvents(), initAudio(), onVoiceResult(), playClickSound(), playCorrectSound(), playTone(), playWrongSound(), renderAllRulesTable() (+15 more)

### Community 12 - "renderPracticeView"
Cohesion: 0.18
Nodes (17): evaluateAndAwardStars(), getTopicProgressData(), getTopicStars(), launchConfetti(), loadAllProgress(), loadProgress(), openLearningPassport(), playConfetti() (+9 more)

### Community 13 - "🤖 AGENTS.md — Hindi Vyakaran & Rachna Guidelines"
Cohesion: 0.08
Nodes (24): 📌 1. Project Overview, 🏛️ 2. Modular Data Architecture, 📷 3. Exam Photograph & Monochrome Print Features, 🏛️ 3. Tri-Module Architecture, 🌟 4.5. 10-Star Milestone Architecture & Learning Passport, ⚠️ 4. Critical Technical Gotchas & Rules, 🔗 5. DOM Contract (Element IDs in `index.html`), 🚀 6. Developer Extension Recipes (+16 more)

### Community 14 - "initProfilesUI"
Cohesion: 0.14
Nodes (24): calculateTotalStars(), initAuthUI(), initBackupRestore(), initGoogleSyncUI(), formatTimeAgo(), renderModalState(), initProfilesUI(), formatGradeLabel() (+16 more)

### Community 16 - "📐 Data Schemas & Contracts — 5thGradeCBSE"
Cohesion: 0.07
Nodes (28): 10. Voice Q&A & AI Grading Schemas, 1. Unified Question Object Schema, 2. Topic / Chapter Metadata Schema, 3. Diagnostic "Spot the Trap / Be the Teacher" Schema, 4. State Persistence Schema (`localStorage`), 5. 10-Star Mastery Architecture & Milestones Schema, 6. Pluggable Storage & Backup Contract (`window.AppStorage`), 6. Storage Key Conventions (+20 more)

### Community 17 - "📱 Multi-Platform App Distribution Roadmap — 5thGradeCBSE"
Cohesion: 0.11
Nodes (18): 🎯 Architectural Philosophy, Architecture for Auto-Updates on iOS, Checklist, Distribution Options, 📱 Multi-Platform App Distribution Roadmap — 5thGradeCBSE, Objectives, Objectives, Objectives (+10 more)

### Community 18 - "google-drive-sync.js"
Cohesion: 0.26
Nodes (17): disconnect(), _emitStatusChange(), _fetchUserInfo(), _findOrCreateRemoteFile(), getClientId(), init(), isConnected(), _loadGisScript() (+9 more)

### Community 19 - "solvers.js"
Cohesion: 0.18
Nodes (15): areCoprime(), checkDivisibility(), gcd(), gcdArray(), getAllDivisibilityResults(), getLongDivision3Numbers(), getLongDivisionHCF(), getPrimesUpTo() (+7 more)

### Community 20 - "🇮🇳 हिंदी व्याकरण व रचना — Class 5 CBSE Learning Hub"
Cohesion: 0.12
Nodes (17): 🌟 10-Star Comprehensive Mastery Progression & Learning Passport, 📋 10-Star Progression Roadmap per Unit, 1. 🏷️ हिंदी व्याकरण: संज्ञा व संज्ञा के पाँच भेद (Nouns & 5 Types), 2. 🔤 हिंदी व्याकरण: वाक्यांश के लिए एक शब्द (One Word Substitution), 3. 🖼️ रचनात्मक लेखन: चित्र वर्णन (Picture Description), 🎮 4 Interactive Learning Modes for Sangya, 🎮 4 Interactive Learning Modes for Vakyansh, 🏆 6 CBSE Exam-Focused Scenes (Real Exam Photos & Cartoons) (+9 more)

### Community 21 - "storage.js"
Cohesion: 0.20
Nodes (11): clearAllAppData(), downloadBackup(), exportData(), get(), importData(), importFromFile(), isAppKey(), isSensitiveKey() (+3 more)

### Community 24 - "tables_lab.js"
Cohesion: 0.10
Nodes (35): 1. Core Directives & Standards, 2. DOM Contract (`index.html` ↔ `app.js`), 3. Math Engine Schemas & Algorithms, 4.5 Modular Architecture & AI Token Efficiency (MANDATORY), 4. CSS Brace Balance & Mobile Drawer Gotchas, 5. Extension Recipes: Adding Subsequent Topics, 5. Topic 6 Architecture: Tables (1 to 20) & Mental Speed Master, 7. Pre-Commit Verification Checklist (+27 more)

### Community 25 - "profile.js"
Cohesion: 0.45
Nodes (13): _applyState(), _captureCurrentState(), createProfile(), deleteProfile(), generateId(), getActiveProfile(), getProfiles(), init() (+5 more)

### Community 26 - "🗺️ SST Map Master — Class 5 CBSE Practice"
Cohesion: 0.15
Nodes (12): 1. 📖 Learn Mode, 2. ❓ Quiz Mode, 3. ⏱️ Timed Challenge Mode, 4. 🏆 Progress Tracking, Persistence & Star Badges, 5. 🖨️ Printable Worksheets Generator, 📚 Curriculum Source & Syllabus Maps, 🎮 Features & Modes, 📁 File Structure (+4 more)

### Community 27 - "qQ"
Cohesion: 0.40
Nodes (3): CG(), Fo, qQ

### Community 28 - "web-llm-0.2.89.mjs"
Cohesion: 0.04
Nodes (40): AN, Ao, Bw, ci(), dD(), dE, dG, di() (+32 more)

### Community 29 - "subprocess"
Cohesion: 0.12
Nodes (5): get_git_modified_files(), main(), resolve_tests_for_files(), run_test_suites(), ensure_ollama_ready()

### Community 30 - "auth.js"
Cohesion: 0.24
Nodes (6): _emitRedeemed(), init(), isLoggedIn(), login(), redeemCode(), _saveUser()

### Community 31 - "AGENTS.md — AI Agent Memory & Operational Guidelines"
Cohesion: 0.15
Nodes (13): 1. World Physical Map (`viewBox="0 0 1000 500"`), 2. Saudi Arabia & Neighbours Map (`viewBox="0 0 750 650"`), 3. DRC & Neighbours Map (`viewBox="250 250 340 380"`), AGENTS.md — AI Agent Memory & Operational Guidelines, 🔗 Contract Between `index.html` and `app.js`, ⚠️ Critical Rule 1: Official Indian Map Boundary (Survey of India), ⚠️ Critical Rule 2: World Physical Map Styling, 🚀 How to Add New Maps (e.g., Term II Syllabus) (+5 more)

### Community 32 - "🎮 Interactive Modes & Pedagogical Pillars"
Cohesion: 0.18
Nodes (10): 1. 📖 Stories & Brain Sparks (Learn Mode), 2. 🕵️ Detective & Decoder Arcade, 3. ❓ Monthly Quick Quiz, 4. 🖼️ Visual Picture Identification Rounds, 5. ⚡ 60-Second Rapid Fire Sprint, 6. 📄 Printable School Worksheets, 🌍 General Knowledge Master — Class 5 CBSE (June, July, August 2026), 🎮 Interactive Modes & Pedagogical Pillars (+2 more)

### Community 34 - "topic4_patterns.js"
Cohesion: 0.20
Nodes (7): CHALLENGE_QUESTIONS_TOPIC_4, computePalindromeSteps(), LEARN_MODULES_TOPIC_4, PATTERN_PRESETS, PRACTICE_POOL_TOPIC_4, SQUARE_NUMBERS_DATA, TRIANGULAR_NUMBERS_DATA

### Community 35 - "topic5_geometry.js"
Cohesion: 0.20
Nodes (9): ANGLE_TYPES_DATA, CHALLENGE_QUESTIONS_TOPIC_5, CLOCK_ANGLES_PRESETS, GEOMETRY_FOUNDATIONS, LEARN_MODULES_TOPIC_5, LINE_RELATIONSHIPS_DATA, POLYGON_DATA, PRACTICE_POOL_TOPIC_5 (+1 more)

### Community 36 - "📚 5th Grade CBSE — Interactive Learning Hub"
Cohesion: 0.18
Nodes (11): 1. View Locally, 2. Host on GitHub Pages, 3. Connect Your Own Ollama / Mac Studio Host (Wi-Fi LAN & Remote HTTPS), 📚 5th Grade CBSE — Interactive Learning Hub, 🛠️ Architecture & Development Standards, 📋 Available Subjects & Roadmap, 🤝 Contributing, 🔮 Future Roadmap & Scope (+3 more)

### Community 37 - "🤖 Agent Guidelines — English Grammar Master"
Cohesion: 0.17
Nodes (12): 10-Star Milestone Architecture Schema, 1. Pedagogical Directives (Class 5 CBSE), 2. DOM Contract (`index.html` ↔ `app.js`), 3. Modular Data Architecture, 4. Data Schema & Content Architecture, 4. Native Web Audio Synthesizer, 5. Mobile Drawer & CSS Isolation Gotchas, 6. How to Add a New Grammar Topic (e.g. Prepositions) (+4 more)

### Community 38 - "Key Improvements"
Cohesion: 0.22
Nodes (8): 1. Off-Canvas Mobile Navigation Drawer, 2. Touch-Friendly Top Navigation & Segmented Tabs, 3. Responsive Lesson & Exercise Experience, 4. Welcome Screen Call-to-Action, Git & Deployment Status, Key Improvements, Visual Verification, Walkthrough: English Grammar Mobile Optimization

### Community 39 - "📝 English Grammar Master — Class 5 CBSE"
Cohesion: 0.22
Nodes (9): 🌟 10 Pedagogical Stars Per Topic, 🛠️ Adding New Exercises, 📝 English Grammar Master — Class 5 CBSE, 🎮 Learning Modes, 🎮 Learning Modes & 10-Star Mastery Architecture, 📋 Learning Passport & Parent Audit Report, 📱 Mobile-First Architecture, 🗂️ Modular Architecture & Data Store (+1 more)

### Community 40 - "topic3_expressions.js"
Cohesion: 0.22
Nodes (8): CHALLENGE_QUESTIONS_TOPIC_3, CLUE_WORDS_DATA, DILEMMA_PRESETS, EXPR_PRESETS_MATH_TO_STATEMENT, EXPR_PRESETS_STATEMENT_TO_MATH, LEARN_MODULES_TOPIC_3, PRACTICE_POOL_TOPIC_3, REAL_WORLD_PRESETS

### Community 41 - "🌍 SST Chapters Practice — Class 5 CBSE"
Cohesion: 0.22
Nodes (8): ⭐ 10-Star Chapter Mastery Architecture, 📚 Curriculum Coverage (Term Revision), 📋 Learning Passport & Parent Audit Report, 🛠️ Modes & Features, 🏗️ Modular Architecture & Adding New Chapters, 🎯 Pedagogical Philosophy, 🌍 SST Chapters Practice — Class 5 CBSE, 📱 Technical Standards

### Community 42 - "topic8_area.js"
Cohesion: 0.36
Nodes (10): attachAreaCheckpointListeners(), CHALLENGE_QUESTIONS_TOPIC_8, LEARN_MODULES_TOPIC_8, PRACTICE_POOL_TOPIC_8, renderAreaCheckpointCard(), renderAreaFoundationsModule(), renderIrregularGridModule(), renderSameAreaModule() (+2 more)

### Community 43 - "🤖 Agent Guidelines — Science Master (Class 5 CBSE)"
Cohesion: 0.25
Nodes (7): 1. Core Directives, 2. Modular Architecture & Data Schema, 3. State Persistence Pattern, 4. Front-End Gotchas & Verification, 5. Voice & Live Conversation Hooks, Adding a New Chapter, 🤖 Agent Guidelines — Science Master (Class 5 CBSE)

### Community 44 - "🤖 SST Chapters Practice — Agent Guidelines"
Cohesion: 0.22
Nodes (8): 1. Core Principles, 2. Modular Data Architecture, 3. CSS & Responsive Drawer Rules, 3. Data Schemas, 4. Voice & Live Conversation Hooks, Chapter Schema (`CHAPTERS_DATA`), Milestone Schema (`CHAPTER_MILESTONES`), 🤖 SST Chapters Practice — Agent Guidelines

### Community 45 - "fractions_lab.js"
Cohesion: 0.17
Nodes (34): completeFractionsLearnCheckpoint(), formatFrac(), formatFracOrMixed(), formatMixed(), gcd(), generateDynamicFractionChallengePool(), generateDynamicFractionQuestion(), generateFractionsPracticeQueue() (+26 more)

### Community 46 - "🔬 Science Master — Class 5 CBSE (EVS Curriculum)"
Cohesion: 0.29
Nodes (6): 🛠️ Modes & Features, 📂 Modular Architecture & File Layout, 🎯 Pedagogical Philosophy: The 4 Thinking Pillars, 🔬 Science Master — Class 5 CBSE (EVS Curriculum), 📚 Syllabus & Worksheet Coverage, 📱 Technical Standards

### Community 47 - "SD"
Cohesion: 0.07
Nodes (9): ai(), bD, Oi(), Po(), SD(), SE, uE, ww() (+1 more)

### Community 48 - "renderWorksheetViewRevision"
Cohesion: 0.90
Nodes (5): renderWorksheetViewRevision(), calculateMetrics(), getSelectedTopics(), updateMetricsUI(), updatePreviewHTML()

### Community 49 - "ollama_bridge.py"
Cohesion: 0.07
Nodes (14): _build_direct_opener(), check_ollama_tags(), create_dual_bridge_pair(), _default_tts_synthesize(), detect_remote_tunnel_tool(), _discover_tts_backend(), ensure_self_signed_cert(), find_ollama_binary() (+6 more)

### Community 51 - "initDrawer"
Cohesion: 0.50
Nodes (3): initDrawer(), close(), toggle()

### Community 52 - "topic1_hcf_lcm.js"
Cohesion: 0.50
Nodes (3): CHALLENGE_QUESTIONS_TOPIC_1, LEARN_MODULES_TOPIC_1, PRACTICE_POOL_TOPIC_1

### Community 53 - "topic2_divisibility.js"
Cohesion: 0.50
Nodes (3): CHALLENGE_QUESTIONS_TOPIC_2, LEARN_MODULES_TOPIC_2, PRACTICE_POOL_TOPIC_2

### Community 54 - "topic_revision.js"
Cohesion: 0.50
Nodes (3): CHALLENGE_QUESTIONS_REVISION, LEARN_MODULES_REVISION, PRACTICE_POOL_REVISION

### Community 56 - "topic9_volume.js"
Cohesion: 0.36
Nodes (10): attachVolumeCheckpointListeners(), CHALLENGE_QUESTIONS_TOPIC_9, LEARN_MODULES_TOPIC_9, PRACTICE_POOL_TOPIC_9, renderBaseAreaHeightModule(), renderCaseStudiesModule(), renderCubeCuboidFormulasModule(), renderSolids3DFoundationsModule() (+2 more)

### Community 57 - "pwa.js"
Cohesion: 0.46
Nodes (5): attachRefreshControls(), checkForUpdate(), injectPwaStyles(), showStatusToast(), showUpdateToast()

### Community 74 - "getFilteredPracticeQuestions"
Cohesion: 0.21
Nodes (12): 6. Voice Q&A & Live Conversation Mode, findMathsTopicAndQuestionById(), formatMathsSpokenText(), getConversationItems(), getFilteredPracticeQuestions(), getMathsPoolForTopic(), getMathsQuestionVoiceItem(), getVoiceQuestions() (+4 more)

### Community 75 - "UN"
Cohesion: 0.12
Nodes (5): aw(), GD(), Tw(), UN(), vw()

### Community 86 - "N"
Cohesion: 0.15
Nodes (22): e(), H(), JB(), M(), N(), nA(), eA(), o() (+14 more)

### Community 87 - "IQ"
Cohesion: 0.08
Nodes (35): bA(), fB(), fQ(), WI(), IQ(), c(), dQ(), eI() (+27 more)

### Community 88 - "Q"
Cohesion: 0.24
Nodes (15): GC(), d(), F(), K(), m(), n(), t(), y() (+7 more)

### Community 89 - "createEngine"
Cohesion: 0.13
Nodes (38): buildConversationMessages(), canTransition(), createEngine(), askCurrentItem(), emit(), ensureProviderReady(), evaluateTranscript(), formatSpokenOptions() (+30 more)

### Community 90 - "IG"
Cohesion: 0.08
Nodes (27): aI(), CI(), D(), qg(), IG(), aA(), bQ(), CI() (+19 more)

### Community 92 - "z"
Cohesion: 0.15
Nodes (7): hN(), ID(), lN(), Pw(), wN(), ZB(), Zw()

### Community 93 - "llm-providers.js"
Cohesion: 0.16
Nodes (31): buildSystemPrompt(), buildUserPrompt(), callAnthropic(), callGemini(), callOllama(), callOpenAI(), callWebLLM(), consumeNDJSONStream() (+23 more)

### Community 94 - "gG"
Cohesion: 0.07
Nodes (23): gG(), a(), bI(), cg(), eA(), Eg(), oI(), UE() (+15 more)

### Community 95 - "OG"
Cohesion: 0.07
Nodes (33): dI(), KI(), LA(), wC(), SI(), WB(), OG(), AC() (+25 more)

### Community 96 - "iQ"
Cohesion: 0.05
Nodes (9): eG(), gw(), iQ, ow(), qD, rE, sG(), vE() (+1 more)

### Community 97 - "createAudioController"
Cohesion: 0.14
Nodes (33): createAudioController(), abortAllPrefetches(), abortCurrentRecognition(), attachLifecycleGuards(), handlePageHide(), handleVisibility(), cleanup(), createIncrementalSpeaker() (+25 more)

### Community 98 - "z"
Cohesion: 0.09
Nodes (7): Qs(), tE, vG(), WG(), xC, xN(), z()

### Community 99 - "Yg"
Cohesion: 0.17
Nodes (21): AG(), BB(), BG(), Bo, _D(), lB(), Mw(), No (+13 more)

### Community 100 - "F"
Cohesion: 0.22
Nodes (6): F(), t(), y(), K(), w(), y()

### Community 101 - "YN"
Cohesion: 0.18
Nodes (10): BN(), CN(), DN(), gN(), NN(), oN(), QN(), sN() (+2 more)

### Community 102 - "fw"
Cohesion: 0.15
Nodes (4): fw, jw(), PN(), TQ()

### Community 104 - "saveActiveState"
Cohesion: 0.36
Nodes (9): completeTopicLearnCheckpoint(), endChallenge(), markModuleInteracted(), renderChallengeView(), renderLearnView(), renderTopicMasteryBanner(), renderViewport(), saveActiveState() (+1 more)

### Community 105 - "Nw"
Cohesion: 0.09
Nodes (14): EN(), fD, go, HE, IN(), Io, nC, Nw() (+6 more)

### Community 106 - "GB"
Cohesion: 0.24
Nodes (11): EI(), k(), kQ(), Q(), b(), H(), oA(), wA() (+3 more)

### Community 107 - ".postMessage"
Cohesion: 0.10
Nodes (10): As(), Bs, constructor(), dC, gs, ko, Mo, $N (+2 more)

### Community 108 - "🎯 Pedagogical Deep Dive: Topic 7 (Fractions Master)"
Cohesion: 0.25
Nodes (8): 1. 🍕 Visual Foundations: The Golden Law of Equal Partitioning, 2. ⚖️ Proper, Improper & Mixed Numbers, 3. 🔍 Equivalence & 3 "No-Pen" Comparison Shortcuts, 4. ➕ Addition & Subtraction: Denominators NEVER Add!, 5. ✖️ "Of", Slicing a Slice & Cross-Cancellation, 6. ➗ Reciprocals & The Measurement Model, 7. ⭐ 3-Star Mastery Track, 🎯 Pedagogical Deep Dive: Topic 7 (Fractions Master)

### Community 111 - "visual-adapter.js"
Cohesion: 0.35
Nodes (15): adaptGKPictureRounds(), adaptHindiChitraScenes(), adaptMapQuestion(), adaptScienceQuestions(), adaptSSTQuestions(), matchDiagramForQuestion(), escapeAttr(), isChoiceRequiredQuestion() (+7 more)

### Community 113 - "📐 Pedagogical Deep Dive: Topic 5 (Geometry, Shapes & Angles)"
Cohesion: 0.40
Nodes (5): 1. 🍕 The Polygons Triangulation Secret: $(n - 2) \times 180^\circ$, 2. 🔺 Triangle Classification: By Angles & By Sides, 3. ⬠ Rhombus vs. Trapezium: The Key Distinctions, 4. 🧮 Missing Angles: Quadrilateral (360°) & Parallelogram Properties, 📐 Pedagogical Deep Dive: Topic 5 (Geometry, Shapes & Angles)

### Community 114 - "OB"
Cohesion: 0.12
Nodes (21): aD(), eC(), GA(), hi(), JD(), JE(), KC(), KD() (+13 more)

### Community 115 - "Q"
Cohesion: 0.13
Nodes (14): G(), Q(), w(), y(), onmessage(), Rw(), TD, tG (+6 more)

### Community 116 - "Yw"
Cohesion: 0.08
Nodes (11): aB, Jg(), Jo, Lo, mC, mE(), Q(), oC (+3 more)

### Community 117 - "voice.js"
Cohesion: 0.32
Nodes (10): listen(), done(), loadVoices(), pickBestVoice(), rankVoices(), replay(), scoreVoice(), speak() (+2 more)

### Community 118 - "A"
Cohesion: 0.23
Nodes (14): bE(), cD(), cw(), fC(), hw(), lG(), nD(), OD (+6 more)

### Community 121 - "create_bridge_server"
Cohesion: 0.31
Nodes (11): create_bridge_server(), _check_auth(), do_GET(), do_OPTIONS(), do_POST(), handle_error(), __init__(), _is_ollama_path() (+3 more)

### Community 122 - "mD"
Cohesion: 0.50
Nodes (3): mD(), Pi(), qi()

### Community 123 - "Dw"
Cohesion: 0.22
Nodes (5): bC, Co, Do, Dw(), Eo

### Community 124 - "BQ"
Cohesion: 0.28
Nodes (8): bi, BQ(), fE(), FG(), hG(), Iw(), kG(), MG()

### Community 125 - "7. Voice Q&A & Pluggable AI Architecture"
Cohesion: 0.25
Nodes (8): 1. Local / Wi-Fi Ollama Bridge (`scripts/ollama_bridge.py`) & Zero-Dependency WebLLM, 2. Per-Subject Hook Contract, 3. Live Conversation Engine & Audio Architecture (`conversation.js`, `conversation-audio.js`, `visual-adapter.js`, `conversation-ui.js`), 4. Key Isolation, Transcript Privacy & Safety Rules, 5. Onboarded Subjects & Visual Coverage (All 7 Mini-Apps Complete), 6. Remaining Extension Points, 7. Voice Q&A & Pluggable AI Architecture, Architecture Overview

### Community 126 - "5. Developer Recipes & Extension Guides"
Cohesion: 0.25
Nodes (8): 5. Developer Recipes & Extension Guides, Recipe 1: Adding a New English Grammar Topic, Recipe 2: Adding a New Subject Card to the Main Hub, Recipe 3: Adding a New Hindi Sangya Word, Formation Pair, or Quiz Question, Recipe 4: Adding a New Hindi Vakyansh Statement, Recipe 5: Adding a New Chitra Varnan Scene, Recipe 6: Adding a New Mathematics Topic, Recipe 7: Adding a New Science or SST Chapter

### Community 127 - "D. Mathematics Mini-App (`/maths/`)"
Cohesion: 0.50
Nodes (4): D. Mathematics Mini-App (`/maths/`), Directory Structure, Math Engine Algorithms, State Machine (`app.js`)

### Community 128 - "open"
Cohesion: 0.33
Nodes (5): escapeHtml(), highlightWordInHtml(), open(), appendBubble(), bindVisualCardEvents()

### Community 131 - "🏛️ Technical Architecture & Developer Guide"
Cohesion: 0.29
Nodes (7): 1. Architectural Philosophy, 2. Design System & CSS Tokens, 3. Mobile-First Responsive Drawer Pattern, 6. Testing & Quality Checklist, Breakpoint Strategy, 🏛️ Technical Architecture & Developer Guide, The Stacking Context Pattern

### Community 132 - "classic-voice.js"
Cohesion: 0.48
Nodes (5): escapeHtml(), mount(), renderDockHtml(), renderToggleBarHtml(), speakPrompt()

### Community 133 - "grader.js"
Cohesion: 0.52
Nodes (6): convertDevanagariAndHindiNums(), convertSpokenNumbers(), gradeClosed(), levenshteinDistance(), normalize(), tokensContainSequence()

### Community 134 - "C. हिंदी व्याकरण व रचना (`/hindi_vyakaran/`)"
Cohesion: 0.33
Nodes (6): C. हिंदी व्याकरण व रचना (`/hindi_vyakaran/`), Chitra Varnan Scene Schema (`SCENE_DATA`), Exam Simulation Controls, Sangya Data Schemas, Tri-Module State Model, Vakyansh Data Schema (`VAKYANSH_DATA`)

### Community 135 - "renderTranslatorModule"
Cohesion: 0.83
Nodes (4): renderTranslatorModule(), render(), renderMathToStmt(), renderStmtToMath()

### Community 136 - "ti"
Cohesion: 0.29
Nodes (3): ti(), d(), t()

### Community 138 - "E. Social Science (SST) Chapters Practice Mini-App (`/sst_chapters/`)"
Cohesion: 0.40
Nodes (5): 10-Star Chapter Mastery Architecture & Learning Passport, Directory Structure, E. Social Science (SST) Chapters Practice Mini-App (`/sst_chapters/`), Long Answer Chunk & Conquer Engine, State Machine & Storage Keys (`app.js`)

### Community 141 - "A. English Grammar Master (`/english_grammer/`)"
Cohesion: 0.50
Nodes (4): A. English Grammar Master (`/english_grammer/`), Native Audio Synthesizer, State Model, Topic Data Schema & 10-Star Mastery

### Community 142 - "renderPuzzleBoard"
Cohesion: 1.00
Nodes (3): renderMissingDigitModule(), renderPuzzleBoard(), updateFeedback()

## Knowledge Gaps
- **42 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `🤖 Agent Guidelines — Mathematics Master` connect `tables_lab.js` to `AGENTS.md`, `getFilteredPracticeQuestions`?**
  _High betweenness centrality (0.034) - this node is a cross-community bridge._
- **Are the 34 inferred relationships involving `OG()` (e.g. with `LA()` and `Ai()`) actually correct?**
  _`OG()` has 34 INFERRED edges - model-reasoned connections that need verification._
- **Should `HindiLearningApp` be split into smaller, more focused modules?**
  _Cohesion score 0.08580246913580247 - nodes in this community are weakly interconnected._
- **Why does `6. Voice Q&A & Live Conversation Mode` connect `getFilteredPracticeQuestions` to `tables_lab.js`?**
  _High betweenness centrality (0.029) - this node is a cross-community bridge._
- **Are the 13 inferred relationships involving `gG()` (e.g. with `bA()` and `e()`) actually correct?**
  _`gG()` has 13 INFERRED edges - model-reasoned connections that need verification._
- **Should `science/app.js` be split into smaller, more focused modules?**
  _Cohesion score 0.09399585921325052 - nodes in this community are weakly interconnected._
- **Why does `formatMathsSpokenText()` connect `getFilteredPracticeQuestions` to `maths/app.js`?**
  _High betweenness centrality (0.029) - this node is a cross-community bridge._