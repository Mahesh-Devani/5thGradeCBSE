# Graph Report - 5thGradeCBSE  (2026-12-11)

## Corpus Check
- 100 files · ~1,146,151 words
- Verdict: corpus is large enough that graph structure adds value.
- Unclassified: 11 file(s) not represented in the graph (top: .css 9, (none) 1, .webmanifest 1)

## Summary
- 2331 nodes · 5149 edges · 144 communities (100 shown, 44 thin omitted)
- Extraction: 94% EXTRACTED · 6% INFERRED · 0% AMBIGUOUS · INFERRED: 322 edges (avg confidence: 0.85)
- Token cost: 0 input · 0 output

## Graph Freshness
- Built from commit: `94ca79d5`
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
- test_milestones.py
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
- renderPracticeView
- playCorrectSound
- UN
- chapter_l17_revolt1857.js
- chapter_l18_struggle.js
- chapter_l19_freedom.js
- chapter_l20_government.js
- chapter_l5_drc.js
- chapter_l6_greenland.js
- chapter_l7_saudi.js
- sst_chapters/data/milestones.js
- renderPuzzleBoard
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
- xC
- Yg
- .replayFromPromptCheckpoint
- .embedAndForward
- fw
- tempfile
- GB
- Nw
- N
- .postMessage
- vG
- NG
- run_jsc
- visual-adapter.js
- run_jsc
- LD
- OB
- YD
- Yw
- voice.js
- A
- .constructor
- test_subject_voice_hooks.py
- create_bridge_server
- .getArtifactPrefillChunks
- Dw
- BQ
- 7. Voice Q&A & Pluggable AI Architecture
- 5. Developer Recipes & Extension Guides
- 🎯 Pedagogical Deep Dive: Topic 1 (Multiples, Factors, HCF & LCM)
- open
- .preparePrefillInput
- oC
- 🏛️ Technical Architecture & Developer Guide
- classic-voice.js
- grader.js
- C. हिंदी व्याकरण व रचना (`/hindi_vyakaran/`)
- 🤖 Agent Guidelines — General Knowledge (GK Master)
- ⚡ Pedagogical Deep Dive: Topic 6 (Tables 1 to 20 & Mental Speed Master)
- .getImageEmbeddings
- E. Social Science (SST) Chapters Practice Mini-App (`/sst_chapters/`)
- FakeOllamaHandler
- TestOllamaBridge
- A. English Grammar Master (`/english_grammer/`)
- F. Science Master Mini-App (`/science/`)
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
- `render()` --indirect_call--> `bA()`  [INFERRED]
  maths/engines/fractions_lab.js → shared/vendor/web-llm-0.2.89.mjs
- `B. Procedural Dynamic Question Generator` --references--> `shuffleOptionsAndGetCorrect()`  [INFERRED]
  maths/AGENTS.md → maths/engines/tables_lab.js
- `ConfettiController` --indirect_call--> `resize()`  [INFERRED]
  general_knowledge/app.js → shared/js/confetti.js

## Import Cycles
- None detected.

## Communities (144 total, 44 thin omitted)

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
Cohesion: 0.10
Nodes (41): 2. Architecture & File Layout, AppState, AudioController, closeModal(), ConfettiController, endSprint(), finishQuiz(), flashScreen() (+33 more)

### Community 7 - "render"
Cohesion: 0.10
Nodes (27): launchConfetti(), playConfetti(), renderAnglesProtractorModule(), getAngleType(), render(), renderClockAnglesModule(), render(), renderClueWordsModule() (+19 more)

### Community 8 - "4. Mini-App Specifications"
Cohesion: 0.25
Nodes (8): 4. Mini-App Specifications, B. Social Science Maps (`/social_sicence_maps/`), Coordinate System & SVG Engine, D. Mathematics Mini-App (`/maths/`), Directory Structure, Math Engine Algorithms, State Machine (`app.js`), Worksheet Print Engine (`@media print`)

### Community 9 - "🔢 Mathematics Master — Class 5 CBSE Learning Hub"
Cohesion: 0.11
Nodes (18): 1. 🍕 The Polygons Triangulation Secret: $(n - 2) \times 180^\circ$, 1. 🍕 Visual Foundations: The Golden Law of Equal Partitioning, 2. ⚖️ Proper, Improper & Mixed Numbers, 2. 🔺 Triangle Classification: By Angles & By Sides, 3. 🔍 Equivalence & 3 "No-Pen" Comparison Shortcuts, 3. ⬠ Rhombus vs. Trapezium: The Key Distinctions, 4. ➕ Addition & Subtraction: Denominators NEVER Add!, 4. 🧮 Missing Angles: Quadrilateral (360°) & Parallelogram Properties (+10 more)

### Community 10 - "check-invariants.py"
Cohesion: 0.11
Nodes (14): check_css_brace_balance(), check_git_hygiene_and_compliance(), check_image_asset_integrity(), check_js_syntax_integrity(), check_learn_mode_checkpoints(), check_mobile_drawer_contract(), check_progress_reset_contract(), check_question_schema_integrity() (+6 more)

### Community 11 - "playClickSound"
Cohesion: 0.11
Nodes (14): playClickSound(), renderAllRulesTable(), renderCoprimeCompositeModule(), renderCoprimesModule(), renderDetectiveModule(), renderLiveTester(), renderLongDivisionModule(), renderProductFormulaModule() (+6 more)

### Community 12 - "renderPracticeView"
Cohesion: 0.35
Nodes (11): evaluateAndAwardStars(), getTopicStars(), loadAllProgress(), loadProgress(), saveProgress(), setTopicStars(), switchTopic(), updateMasteryBannerLive() (+3 more)

### Community 13 - "🤖 AGENTS.md — Hindi Vyakaran & Rachna Guidelines"
Cohesion: 0.08
Nodes (24): 📌 1. Project Overview, 🏛️ 2. Modular Data Architecture, 📷 3. Exam Photograph & Monochrome Print Features, 🏛️ 3. Tri-Module Architecture, 🌟 4.5. 10-Star Milestone Architecture & Learning Passport, ⚠️ 4. Critical Technical Gotchas & Rules, 🔗 5. DOM Contract (Element IDs in `index.html`), 🚀 6. Developer Extension Recipes (+16 more)

### Community 14 - "initProfilesUI"
Cohesion: 0.15
Nodes (23): calculateTotalStars(), initAuthUI(), initBackupRestore(), initGoogleSyncUI(), formatTimeAgo(), renderModalState(), initProfilesUI(), formatGradeLabel() (+15 more)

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
Nodes (35): 1. Core Directives & Standards, 2. DOM Contract (`index.html` ↔ `app.js`), 3. Math Engine Schemas & Algorithms, 4.5 Modular Architecture & AI Token Efficiency (MANDATORY), 4. CSS Brace Balance & Mobile Drawer Gotchas, 5. Extension Recipes: Adding Subsequent Topics, 5. Topic 6 Architecture: Tables (1 to 20) & Mental Speed Master, 6. Pre-Commit Verification Checklist (+27 more)

### Community 25 - "profile.js"
Cohesion: 0.45
Nodes (13): _applyState(), _captureCurrentState(), createProfile(), deleteProfile(), generateId(), getActiveProfile(), getProfiles(), init() (+5 more)

### Community 26 - "🗺️ SST Map Master — Class 5 CBSE Practice"
Cohesion: 0.15
Nodes (12): 1. 📖 Learn Mode, 2. ❓ Quiz Mode, 3. ⏱️ Timed Challenge Mode, 4. 🏆 Progress Tracking, Persistence & Star Badges, 5. 🖨️ Printable Worksheets Generator, 📚 Curriculum Source & Syllabus Maps, 🎮 Features & Modes, 📁 File Structure (+4 more)

### Community 28 - "web-llm-0.2.89.mjs"
Cohesion: 0.05
Nodes (40): AN, BN(), Bw, ci(), CN(), dE, dG, _E (+32 more)

### Community 29 - "subprocess"
Cohesion: 0.13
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
Cohesion: 0.20
Nodes (10): 1. View Locally, 2. Host on GitHub Pages, 📚 5th Grade CBSE — Interactive Learning Hub, 🛠️ Architecture & Development Standards, 📋 Available Subjects & Roadmap, 🤝 Contributing, 🔮 Future Roadmap & Scope, 🌟 Key Highlights (+2 more)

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
Nodes (8): ai(), bD, CG(), Jg(), Oi(), Po(), SD(), SE

### Community 48 - "renderWorksheetViewRevision"
Cohesion: 0.90
Nodes (5): renderWorksheetViewRevision(), calculateMetrics(), getSelectedTopics(), updateMetricsUI(), updatePreviewHTML()

### Community 49 - "ollama_bridge.py"
Cohesion: 0.09
Nodes (10): _build_direct_opener(), check_ollama_tags(), _default_tts_synthesize(), _discover_tts_backend(), ensure_self_signed_cert(), find_ollama_binary(), get_lan_ip(), main() (+2 more)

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

### Community 73 - "renderPracticeView"
Cohesion: 0.27
Nodes (13): bindMasteryBannerEvents(), endChallenge(), getFilteredPracticeQuestions(), getTopicProgressData(), markModuleInteracted(), openLearningPassport(), renderChallengeView(), renderLearnView() (+5 more)

### Community 74 - "playCorrectSound"
Cohesion: 0.27
Nodes (11): completeTopicLearnCheckpoint(), initAudio(), playCorrectSound(), playFanfare(), playTone(), playWrongSound(), renderMentalEstimatorModule(), renderView() (+3 more)

### Community 75 - "UN"
Cohesion: 0.09
Nodes (9): aw(), eE, fN(), GD(), nE, PC(), Tw(), UN() (+1 more)

### Community 86 - "renderPuzzleBoard"
Cohesion: 1.00
Nodes (3): renderMissingDigitModule(), renderPuzzleBoard(), updateFeedback()

### Community 87 - "IQ"
Cohesion: 0.07
Nodes (39): bA(), bI(), fB(), fQ(), WI(), IQ(), c(), dQ() (+31 more)

### Community 88 - "Q"
Cohesion: 0.08
Nodes (39): DN(), GC(), d(), F(), K(), m(), n(), t() (+31 more)

### Community 89 - "createEngine"
Cohesion: 0.13
Nodes (38): buildConversationMessages(), canTransition(), createEngine(), askCurrentItem(), emit(), ensureProviderReady(), evaluateTranscript(), formatSpokenOptions() (+30 more)

### Community 90 - "IG"
Cohesion: 0.08
Nodes (30): aI(), CI(), D(), k(), qg(), IG(), aA(), bQ() (+22 more)

### Community 92 - "z"
Cohesion: 0.16
Nodes (11): As(), hN(), ID(), lN(), Pw(), Qs(), wN(), xN() (+3 more)

### Community 93 - "llm-providers.js"
Cohesion: 0.17
Nodes (27): buildSystemPrompt(), buildUserPrompt(), callAnthropic(), callGemini(), callOllama(), callOpenAI(), callWebLLM(), consumeNDJSONStream() (+19 more)

### Community 94 - "gG"
Cohesion: 0.08
Nodes (19): gG(), a(), cg(), eA(), Eg(), oI(), UE(), ug() (+11 more)

### Community 95 - "OG"
Cohesion: 0.10
Nodes (17): dI(), EI(), KI(), wC(), Q(), b(), oA(), wA() (+9 more)

### Community 97 - "createAudioController"
Cohesion: 0.15
Nodes (28): createAudioController(), abortCurrentRecognition(), attachLifecycleGuards(), handlePageHide(), handleVisibility(), cleanup(), createIncrementalSpeaker(), defaultBridgeSpeak() (+20 more)

### Community 98 - "xC"
Cohesion: 0.12
Nodes (4): tE, uE, xC, xE

### Community 99 - "Yg"
Cohesion: 0.17
Nodes (21): AG(), BB(), BG(), Bo, _D(), lB(), Mw(), No (+13 more)

### Community 100 - ".replayFromPromptCheckpoint"
Cohesion: 0.15
Nodes (3): aB, ho, rC

### Community 101 - ".embedAndForward"
Cohesion: 0.14
Nodes (3): qD, Qo, vE()

### Community 102 - "fw"
Cohesion: 0.15
Nodes (4): fw, jw(), PN(), TQ()

### Community 104 - "GB"
Cohesion: 0.13
Nodes (22): LA(), SI(), WB(), AC(), dA(), tA(), E(), GB() (+14 more)

### Community 105 - "Nw"
Cohesion: 0.10
Nodes (13): EN(), fD, go, HE, IN(), Io, nC, Nw() (+5 more)

### Community 106 - "N"
Cohesion: 0.15
Nodes (22): e(), H(), JB(), M(), N(), nA(), eA(), o() (+14 more)

### Community 107 - ".postMessage"
Cohesion: 0.12
Nodes (8): Bs, constructor(), dC, gs, ko, $N, postMessage(), xw()

### Community 108 - "vG"
Cohesion: 0.17
Nodes (5): NE(), vG(), WE, WG(), xG()

### Community 111 - "visual-adapter.js"
Cohesion: 0.35
Nodes (15): adaptGKPictureRounds(), adaptHindiChitraScenes(), adaptMapQuestion(), adaptScienceQuestions(), adaptSSTQuestions(), matchDiagramForQuestion(), escapeAttr(), isChoiceRequiredQuestion() (+7 more)

### Community 113 - "LD"
Cohesion: 0.15
Nodes (11): dD(), di(), eC(), JD(), KD(), LD(), Li(), RB() (+3 more)

### Community 114 - "OB"
Cohesion: 0.27
Nodes (13): aD(), GA(), hi(), JE(), KC(), KE(), ki(), LE() (+5 more)

### Community 115 - "YD"
Cohesion: 0.21
Nodes (3): _i, TD, YD

### Community 116 - "Yw"
Cohesion: 0.17
Nodes (4): Jo, Lo, mC, Yw()

### Community 117 - "voice.js"
Cohesion: 0.32
Nodes (10): listen(), done(), loadVoices(), pickBestVoice(), rankVoices(), replay(), scoreVoice(), speak() (+2 more)

### Community 118 - "A"
Cohesion: 0.32
Nodes (12): bE(), cD(), cw(), fC(), hw(), lG(), nD(), A() (+4 more)

### Community 119 - ".constructor"
Cohesion: 0.17
Nodes (3): Fo, so, Yo

### Community 121 - "create_bridge_server"
Cohesion: 0.40
Nodes (9): create_bridge_server(), _check_auth(), do_GET(), do_OPTIONS(), do_POST(), __init__(), _is_ollama_path(), _proxy_request() (+1 more)

### Community 123 - "Dw"
Cohesion: 0.22
Nodes (5): bC, Co, Do, Dw(), Eo

### Community 124 - "BQ"
Cohesion: 0.28
Nodes (8): bi, BQ(), fE(), FG(), hG(), Iw(), kG(), MG()

### Community 125 - "7. Voice Q&A & Pluggable AI Architecture"
Cohesion: 0.25
Nodes (8): 1. Local / Wi-Fi Ollama Bridge (`scripts/ollama_bridge.py`) & Zero-Dependency WebLLM, 2. Per-Subject Hook Contract, 3. Live Conversation Engine & Audio Architecture (`conversation.js`, `conversation-audio.js`, `visual-adapter.js`, `conversation-ui.js`), 4. Key Isolation, Transcript Privacy & Safety Rules, 4. Onboarded Subjects & Visual Coverage, 5. Remaining Extension Points, 7. Voice Q&A & Pluggable AI Architecture, Architecture Overview

### Community 126 - "5. Developer Recipes & Extension Guides"
Cohesion: 0.25
Nodes (8): 5. Developer Recipes & Extension Guides, Recipe 1: Adding a New English Grammar Topic, Recipe 2: Adding a New Subject Card to the Main Hub, Recipe 3: Adding a New Hindi Sangya Word, Formation Pair, or Quiz Question, Recipe 4: Adding a New Hindi Vakyansh Statement, Recipe 5: Adding a New Chitra Varnan Scene, Recipe 6: Adding a New Mathematics Topic, Recipe 7: Adding a New Science or SST Chapter

### Community 127 - "🎯 Pedagogical Deep Dive: Topic 1 (Multiples, Factors, HCF & LCM)"
Cohesion: 0.25
Nodes (8): 1. 🧠 HCF vs LCM Detective: Which One To Use When?, 2. ⚡ The Mental Estimator: Boundary Deductions, 3. 🕵️ Be the Teacher: Spot the Mistakes (Diagnostic Suite Across All Topics), 3. ➗ Long Division Method for HCF (Successive Division / Euclidean Algorithm), 4. ⚖️ Product Relation Formula, 4. 🪜 Short Division Method: The Crucial HCF vs LCM Difference, 5. 🤝 Co-Primes & Twin Primes, 🎯 Pedagogical Deep Dive: Topic 1 (Multiples, Factors, HCF & LCM)

### Community 128 - "open"
Cohesion: 0.36
Nodes (3): escapeHtml(), highlightWordInHtml(), open()

### Community 129 - ".preparePrefillInput"
Cohesion: 0.29
Nodes (4): Ao, gw(), sG(), YC()

### Community 130 - "oC"
Cohesion: 0.25
Nodes (4): oC, WD, Wi, xi()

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

### Community 135 - "🤖 Agent Guidelines — General Knowledge (GK Master)"
Cohesion: 0.33
Nodes (5): 1. Content Boundary (MANDATORY), 3. Storage Schema & Session Restore, 4. Front-End Gotchas & Verification, 🤖 Agent Guidelines — General Knowledge (GK Master), loadState()

### Community 136 - "⚡ Pedagogical Deep Dive: Topic 6 (Tables 1 to 20 & Mental Speed Master)"
Cohesion: 0.33
Nodes (6): 1. 🔲 The 20×20 Commutative Symmetry Fold ($A \times B = B \times A$), 2. 🔨 The Distributive "Split-and-Add Hammer", 3. ⚡ The Vedic Base-10 Cross-Addition (Teen × Teen Mental Flash), 4. 🪜 Doubling Ladders & Sanity Rules, 5. ⭐ Anti-Rote Milestone Rules & Procedural Question Generator, ⚡ Pedagogical Deep Dive: Topic 6 (Tables 1 to 20 & Mental Speed Master)

### Community 138 - "E. Social Science (SST) Chapters Practice Mini-App (`/sst_chapters/`)"
Cohesion: 0.40
Nodes (5): 10-Star Chapter Mastery Architecture & Learning Passport, Directory Structure, E. Social Science (SST) Chapters Practice Mini-App (`/sst_chapters/`), Long Answer Chunk & Conquer Engine, State Machine & Storage Keys (`app.js`)

### Community 141 - "A. English Grammar Master (`/english_grammer/`)"
Cohesion: 0.50
Nodes (4): A. English Grammar Master (`/english_grammer/`), Native Audio Synthesizer, State Model, Topic Data Schema & 10-Star Mastery

### Community 142 - "F. Science Master Mini-App (`/science/`)"
Cohesion: 0.50
Nodes (4): Directory Structure, F. Science Master Mini-App (`/science/`), Key Features & Thinking Pillars, State Machine & Storage Keys (`app.js`)

## Knowledge Gaps
- **44 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `z()` connect `z` to `oC`, `.getImageEmbeddings`, `web-llm-0.2.89.mjs`, `SD`, `UN`, `Q`, `iQ`, `xC`, `Yg`, `.replayFromPromptCheckpoint`, `.embedAndForward`, `fw`, `vG`, `LD`, `YD`, `Yw`, `A`, `.constructor`, `.getArtifactPrefillChunks`, `Dw`, `BQ`?**
  _High betweenness centrality (0.034) - this node is a cross-community bridge._
- **Are the 34 inferred relationships involving `OG()` (e.g. with `LA()` and `Ai()`) actually correct?**
  _`OG()` has 34 INFERRED edges - model-reasoned connections that need verification._
- **Should `HindiLearningApp` be split into smaller, more focused modules?**
  _Cohesion score 0.08580246913580247 - nodes in this community are weakly interconnected._
- **Why does `gG()` connect `gG` to `GB`, `N`, `vG`, `SD`, `IQ`, `Q`, `IG`, `web-llm-0.2.89.mjs`, `OG`?**
  _High betweenness centrality (0.034) - this node is a cross-community bridge._
- **Are the 13 inferred relationships involving `gG()` (e.g. with `bA()` and `e()`) actually correct?**
  _`gG()` has 13 INFERRED edges - model-reasoned connections that need verification._
- **Should `science/app.js` be split into smaller, more focused modules?**
  _Cohesion score 0.09399585921325052 - nodes in this community are weakly interconnected._
- **Why does `OG()` connect `OG` to `GB`, `N`, `vG`, `SD`, `IQ`, `Q`, `IG`, `web-llm-0.2.89.mjs`, `gG`?**
  _High betweenness centrality (0.023) - this node is a cross-community bridge._