# 🤖 AGENTS.md — Hindi Vyakaran & Rachna Guidelines

> **Target Audience:** Future AI coding agents (Antigravity, Gemini, Claude, GPT, etc.) and software engineers maintaining or extending `hindi_vyakaran/`.

---

## 📌 1. Project Overview

- **Module Name:** हिंदी व्याकरण व रचना (Hindi Vyakaran & Creative Composition)
- **Target Audience:** Class 5 CBSE Students (Ages 9–11).
- **Pedagogical Goal:** Deductive, logic-first learning — teaching word formation rules (उपसर्ग, प्रत्यय, संधि) and structured writing (5-Step Golden Formula) rather than rote memorization.
- **Core Files:**
  - [`index.html`](index.html): Semantic layout, mobile off-canvas drawer, top bar controls, and dual workspaces.
  - [`styles.css`](styles.css): Saffron glassmorphic design system, CSS variables, B&W exam print filter, responsive media queries.
  - [`app.js`](app.js): Pure vanilla ES6+ engine (`HindiLearningApp`), state management, Web Audio synthesizer, and canvas confetti.
  - [`images/`](images/): High-resolution authentic exam-style photographs for all 6 scenes.
  - [`README.md`](README.md): Pedagogical reference, formula cheat sheet, and curriculum catalog.

---

## 🏛️ 2. Modular Data Architecture

The curriculum datasets, question pools, and milestones are modularized in `hindi_vyakaran/data/`:
- `data/chitra_varnan.js` (`SCENE_DATA`: 6 Class 5 scenarios with SVGs, real photos, and hotspots)
- `data/vakyansh.js` (`VAKYANSH_DATA` + `VAKYANSH_QUIZ_POOL`)
- `data/sangya.js` (`SANGYA_TYPES_DATA`, `BHAVVACHAK_NIRMAN_DATA`, `SANGYA_COMPARISON_DATA`, `SANGYA_SORT_ITEMS`, `SANGYA_QUIZ_POOL`, `SANGYA_CHALLENGE_POOL`)
- `data/kaal.js` (`KAAL_TYPES_DATA`, `KAAL_TRANSFORM_DATA`, `KAAL_COMPARISON_DATA`, `KAAL_SORT_ITEMS`, `KAAL_QUIZ_POOL`, `KAAL_CHALLENGE_POOL`)
- `data/anuchchhed.js` (`ANUCHCHHED_RULES_DATA`, `ANUCHCHHED_TOPICS`, `ANUCHCHHED_QUIZ_POOL`)
- `data/milestones.js` (`HINDI_EXAM_TRAPS`, `createChitraSceneMilestones`, `HINDI_MILESTONES`)

> [!IMPORTANT]
> **AI Token Optimization Rule**: When modifying questions, scenes, words, or milestones, ALWAYS edit the targeted `hindi_vyakaran/data/*.js` file directly. Never add static curriculum data to `app.js`.

---

## 🏛️ 3. Tri-Module Architecture

The application hosts three primary curriculum modules switchable via `switchModule(moduleName)`:

```
                                  ┌──────────────────────────────┐
                                  │      HindiLearningApp        │
                                  └──────────────┬───────────────┘
                                                 │
            ┌────────────────────────────────────┼────────────────────────────────────┐
            ▼                                    ▼                                    ▼
 🏷️ संज्ञा व संज्ञा के 5 भेद          🔤 वाक्यांश के लिए एक शब्द               🖼️ रचनात्मक लेखन: चित्र वर्णन
 (Module: 'sangya')                   (Module: 'vakyansh' — DEFAULT)          (Module: 'chitra')
 ├── 1. 📖 सीखें (Cards, Mirror, Lab) ├── 1. 📖 सीखें व समझें (Cards & Search) ├── 1. 🔍 चित्र अवलोकन (Hotspots)
 ├── 2. 🏷️ भेद पहचानो (5-Bucket Game) ├── 2. 🃏 मिलान खेल (Memory Match Game) ├── 2. 🔤 शब्द भंडार (Vocab Bank)
 ├── 3. ❓ अभ्यास क्विज़ (15 MCQs)    ├── 3. ❓ अभ्यास क्विज़ (12 MCQ Quiz)   ├── 3. 🧩 वाक्य खेल (Jumbled Puzzle)
 └── 4. ⚡ 60s स्पीड चैलेंज (Timed)   └── 4. 🎯 60s स्पीड चैलेंज (Timed)      └── 4. ✍️ आदर्श उत्तर व नोटपैड
```

### Module 1: संज्ञा व संज्ञा के पाँच भेद (`sangya`)
- **CBSE Class 5 Scope**: 5 Types (व्यक्तिवाचक, जातिवाचक, भाववाचक, द्रव्यवाचक, समुदायवाचक).
- **Data Source**: `SANGYA_TYPES_DATA`, `BHAVVACHAK_NIRMAN_DATA`, `SANGYA_COMPARISON_DATA`, `SANGYA_SORT_ITEMS`, `SANGYA_QUIZ_POOL`, `SANGYA_CHALLENGE_POOL`.
- **Key Modules**: Grand Definition card, Comparison Mirror, Abstract Noun Formation Lab, 5-Bucket Classifier, 15-MCQ Quiz, and 60-Second Challenge.

### Module 2: वाक्यांश के लिए एक शब्द (`vakyansh` — Default Launch Topic)
- **12 CBSE Statements**: Broken down into prefixes, roots, and intuitive mental models.
- **Data Source**: `VAKYANSH_DATA` array and `VAKYANSH_QUIZ_POOL` array in `app.js`.
- **Search & Filter**: Real-time keyword filter across Hindi and English translations, plus category chips (*स्वभाव व आचरण*, *कर्म व परिश्रम*, *जीवन व प्रकृति*).

### Module 3: रचनात्मक लेखन: चित्र वर्णन (`chitra`)
- **6 CBSE Exam Scenes**: Park, Rainy Day, School Sports Day, Birthday Party, Village Morning, Zoo Excursion.
- **5-Step Golden Formula**:
  1. स्थान परिचय (Setting the Scene)
  2. वातावरण व मौसम (Atmosphere / Weather)
  3. मुख्य गतिविधि (Primary Actions)
  4. बारीक विवरण (Subtle Details & Objects)
  5. निष्कर्ष / भाव (Overall Emotion & Conclusion)

---

## 📷 3. Exam Photograph & Monochrome Print Features

CBSE Class 5 examinations present students with real photographs printed on black & white question papers. To provide authentic exam readiness, the app implements two dedicated view toggles:

### A. Real Exam Photo vs. Cartoon Illustration (`this.state.imageViewMode`)
- **Default**: `'real'` (Authentic photograph).
- **Alternative**: `'cartoon'` (Clean SVG vector illustration).
- **Dynamic Hotspot Mapping**:
  - SVG cartoons use coordinates in `scene.hotspots` (`{ x, y }`).
  - Real photographs use coordinates in `scene.hotspotsReal` (`{ x, y }`).
  - `getSceneHotspots(scene)` automatically selects the correct coordinate set.

### B. Black & White Exam Paper Print Simulation (`this.state.isBWMode`)
- **Default**: `false` (Full natural color).
- **Toggle Button**: `#btn-toggle-bw` (`[🖨️ B&W प्रिंट]`).
- **Mechanism**: Toggles class `.bw-exam-mode` on `#picture-illustration-wrapper`:
  ```css
  .picture-illustration-wrapper.bw-exam-mode .scene-real-photo,
  .picture-illustration-wrapper.bw-exam-mode .illustration-canvas svg {
    filter: grayscale(100%) contrast(1.25) brightness(0.95);
  }
  ```
- **Hotspot Visibility**: Hotspot buttons (`.hotspot-btn`) remain vivid amber/green with high contrast on top of the grayscale background.

---

## ⚠️ 4. Critical Technical Gotchas & Rules

### Gotcha 1: CSS Brace Balance Before Media Queries (CRITICAL)
> [!CAUTION]
> **A single unclosed brace `{` in CSS will silently disable all subsequent `@media` queries!**
> The browser parser treats the `@media` rule as nested inside the unclosed selector, causing the mobile drawer and responsive styling to fail silently without generating console errors.
>
> **Mandatory Verification**: Always run this check after modifying `styles.css`:
> ```bash
> node -e "const css=require('fs').readFileSync('hindi_vyakaran/styles.css','utf8');let o=0;for(let c of css){if(c==='{')o++;if(c==='}')o--;}console.log('Open braces:',o);"
> ```
> The output MUST be `Open braces: 0`.

### Gotcha 2: Mobile Overflow Prevention
In `@media (max-width: 860px)`, you must maintain:
```css
html, body {
  overflow-x: hidden;
  width: 100%;
}
.app-container {
  flex-direction: column;
  min-height: 100vh;
  width: 100%;
  overflow-x: hidden;
}
```
Without `flex-direction: column` and `overflow-x: hidden` on `.app-container`, the horizontal flex row will push `.main-content` past the viewport width when `.sidebar` is off-canvas.

### Gotcha 3: Stacking Context for Off-Canvas Drawer
Inside `.app-container`, `#sidebar-backdrop` and `#sidebar` must remain direct sibling elements:
- `#sidebar-backdrop`: `z-index: 95; position: fixed;`
- `#sidebar`: `z-index: 100; position: fixed;`
- `#menu-toggle-btn`: Visible only on mobile (`display: flex` at `≤ 860px`).

### Gotcha 4: Session State Persistence Across Refreshes (MANDATORY)
Whenever adding or modifying interactive modes, subtabs, or filters in `hindi_vyakaran/`:
- Always persist state changes via `this.saveAppState()` and restore them in `this.loadAppState()`.
- Storage keys:
  - `cbse5_hindi_active_state`: activeModule, currentSceneId, chitraMode, vakyanshMode, sangyaMode, sangyaSubtab, sangyaLabFilter, vakyanshFilter, showEnglish, imageViewMode, isBWMode, chitraDrafts, in-progress quiz sessions.
  - `cbse5_hindi_module_progress`: Detailed progression metrics across all 8 units (typesRead, cardsRead, hotspotsViewed, trapsDiagnosed, quizScores, challengeHighScores).
  - `cbse5_hindi_sangya_stars`: 0-10 integer.
  - `cbse5_hindi_kaal_stars`: 0-10 integer.
  - `cbse5_hindi_anuchchhed_stars`: 0-10 integer.
  - `cbse5_hindi_vakyansh_stars`: 0-10 integer.
  - `cbse5_chitra_varnan_stars`: `{ [sceneId]: 0-10 }` JSON map.
- Total Curriculum Stars: **100 Stars** ($10 + 10 + 10 + 10 + 6 \times 10$).
- **Future Scope (User Accounts)**: Maintain clean, structured JSON schemas to support upcoming Google Sign-In / account profile sync.

---

## 🌟 4.5. 10-Star Milestone Architecture & Learning Passport

The app features an integrated 100-Star progression system across 10 units:
1. `sangya` (संज्ञा व पाँच भेद): 10 Stars
2. `kaal` (काल व उसके भेद — भूत, वर्तमान, भविष्यत्): 10 Stars
3. `anuchchhed` (अनुच्छेद लेखन — एकल पैराग्राफ रचना): 10 Stars
4. `vakyansh` (वाक्यांश के लिए एक शब्द): 10 Stars
5. `chitra_park`, `chitra_rain`, `chitra_sports`, `chitra_birthday`, `chitra_village`, `chitra_zoo`: 10 Stars each (60 Stars)

### Milestone Schema
Defined in `HINDI_MILESTONES[unitKey]`:
```javascript
{
  id: string,
  title: string,
  desc: string,
  hint: string,
  check: (progressData) => boolean
}
```

### Diagnostic Exam Traps
Defined in `HINDI_EXAM_TRAPS[moduleKey]`:
```javascript
{
  title: string,
  desc: string,
  question: string,
  options: string[],
  correct: number,
  exp: string
}
```

---

## 🔗 5. DOM Contract (Element IDs in `index.html`)

When modifying HTML or JavaScript, **DO NOT rename or delete these element IDs**:

| Element ID | Purpose in `app.js` |
|---|---|
| `nav-item-sangya` | Curriculum switcher button for Sangya |
| `nav-item-vakyansh` | Curriculum switcher button for Vakyansh |
| `nav-item-chitra` | Curriculum switcher button for Chitra Varnan |
| `btn-passport` | Top bar Learning Passport trigger button |
| `passport-modal` | Modal overlay for 10-Star Learning Passport |
| `btn-passport-close-x` | Header close button in passport modal |
| `btn-passport-close` | Footer close button in passport modal |
| `btn-passport-action` | Action guidance button in passport modal |
| `btn-modal-passport` | Launch passport from results modal |
| `chitra-mastery-banner-container` | Container for Chitra scene mastery banner |
| `sidebar-scenes-container`| Collapsible container for Chitra scenes (hidden in Vakyansh & Sangya modes) |
| `sidebar-topics` | Container where the 6 scene buttons are populated dynamically |
| `menu-toggle-btn` | Mobile drawer hamburger button (`☰ विषय`) |
| `btn-translate-toggle` | Bilingual English ON/OFF toggle button |
| `btn-view-real` | Switch to Real Exam Photograph |
| `btn-view-cartoon` | Switch to Vector Cartoon Illustration |
| `btn-toggle-bw` | Toggle Black & White Exam Paper Print mode |
| `bw-toggle-label` | Text label for B&W toggle button (`B&W प्रिंट` / `B&W प्रिंट (ON)`) |
| `picture-illustration-wrapper`| Relative wrapper hosting the image/SVG and hotspots |
| `illustration-canvas` | Container where photo or SVG is injected |
| `hotspot-detail-box` | Bottom bar displaying tapped hotspot word & sentence |
| `sangya-area` | Main container for Sangya workspace |
| `sangya-workspace` | Dynamic container rendered by Sangya mode handlers |
| `vakyansh-area` | Main container for Vakyansh workspace |
| `vakyansh-workspace` | Dynamic container rendered by Vakyansh mode handlers |
| `mode-tabs` | Tab strip container (dynamically filled based on active module) |
| `confetti-canvas` | Fullscreen HTML5 canvas for celebratory star rewards |

---

## 🚀 6. Developer Extension Recipes

### Recipe 1: Adding a 13th Vakyansh Statement
1. Open `hindi_vyakaran/app.js`.
2. Locate `const VAKYANSH_DATA = [...]`.
3. Add a new object conforming to the schema:
   ```javascript
   {
     id: 13,
     phraseHi: 'जो सब कुछ जानता हो',
     phraseEn: 'One who knows everything',
     wordHi: 'सर्वज्ञ',
     wordEn: 'Omniscient',
     translit: 'Sarvajna',
     formula: 'सर्व (सब कुछ) + ज्ञ (जानने वाला)',
     clue: 'ईश्वर सर्वज्ञ हैं—उन्हें हर बात का पहले से ज्ञान होता है।',
     exampleHi: 'ईश्वर सर्वज्ञ और सर्वव्यापी हैं।',
     exampleEn: 'God is omniscient and omnipresent.',
     oppositeHi: 'अल्पज्ञ (कम जानने वाला)',
     category: 'nature' // 'behavior' | 'action' | 'nature'
   }
   ```
4. Add corresponding practice question(s) to `VAKYANSH_QUIZ_POOL`.
5. Run `node -c hindi_vyakaran/app.js` to verify syntax.

### Recipe 2: Adding a 7th Chitra Varnan Scene
1. Place the authentic exam photo in `hindi_vyakaran/images/scene_<id>_real.jpg`.
2. Open `hindi_vyakaran/app.js` and add a new object to `SCENE_DATA`:
   - `id`: Unique lowercase ID (e.g. `'railway'`).
   - `title`: Hindi scene title (e.g. `'रेलवे स्टेशन का दृश्य'`).
   - `realImage`: Path to image (`'images/scene_railway_real.jpg'`).
   - `hotspotsReal`: Array of 6 objects with `{ id, x, y }` coordinates matching the photo.
   - `hotspots`: Array of 6 objects with `{ id, x, y, title, translit, meaningEn, type, sentenceHi, sentenceEn }`.
   - `svg`: Vector SVG fallback markup.
   - `puzzleSteps`: 5-sentence jumbled word steps.
   - `modelAnswer`: 5-sentence model answer paragraph and grammar tips.
3. The sidebar scene list, navigation, and stars tracker will automatically adapt with zero extra HTML changes.

---

## 🎙️ Voice & Live Conversation Hooks (`hi-IN`)

- Exposes `window.getVoiceQuestions()`, `window.onVoiceResult()`, `window.getConversationItems(moduleId)`, `window.onConversationResult()`, and `window.launchConversationMode(overrideModuleId)`.
- Supports **Vakyansh**, **Sangya**, and all **6 Chitra Varnan** picture description scenes (`realImage` photo + cartoon `altSvg` switcher + `modelAnswer.fullParagraphHi` rubrics) in Hindi (`lang: 'hi-IN'`).
- Backed by Devanagari digit/number normalization (`shared/js/grader.js`) and Devanagari voice intent matching (`shared/js/conversation.js`).
