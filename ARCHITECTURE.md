# CareerPath AI – System Architecture & Development Plan

> **Tagline:** One Platform. Every Chapter. Every Topic. Every Exam.  
> **Type:** NCERT Learning (Classes 6–12) + Bilingual MCQ Practice (English & Telugu) + Competitive Exam Preparation Platform  
> **Stack:** HTML5, CSS3, Vanilla JavaScript, LocalStorage (Frontend-only Demo)

---

## 1. Project Overview

CareerPath AI is a modular, responsive, client-side educational platform designed to unify **NCERT foundational learning (Classes 6–12)** with **competitive exam preparation** (UPSC, APPSC, TSPSC, SSC, Banking, Railway, NEET, JEE, CUET, CTET, AP TET, NDA, CDS, AFCAT, Agniveer) in **English and Telugu**.

### Core Engineering Principles
- **Zero-Backend Demo Architecture:** Runs directly in VS Code Live Server or static hosting using HTML5, CSS3, Vanilla JS, JSON data files, and browser `localStorage`.
- **Honest Coverage Tracking:** Never advertises 100% coverage unless every mapped chapter, section, paragraph, and topic has verified source status and approved non-duplicate MCQs.
- **No Fabricated Facts:** Never invents NCERT page references, exact textbook quotations, exam notification dates, age limits, or vacancies. All demo items are explicitly marked as **Sample Demo Content**, and official exam metadata carries verification timestamps and source placeholders.
- **Rule-Based Smart Learning:** Revision recommendations use transparent, deterministic scoring rules (accuracy thresholds, attempt history, uncompleted topic priority) and are explicitly labeled as rule-based logic rather than live AI.
- **Bilingual Integrity:** English (`en`) and Telugu (`te`) content share canonical content IDs so switching language preserves active quiz/test state, timer, selected answers, and bookmarks.

---

## 2. User Roles (Frontend Demo)

| Role | Access & Capabilities | Persistence |
| :--- | :--- | :--- |
| **Guest / Visitor** | Browse Home, Classes 6–12, Subjects, Chapters, Topic previews, Competitive Exams, Question Bank, Practice Quizzes, Mock Tests | `localStorage` (`cp_state_v1`) |
| **Student (Demo Account)** | All Guest features + Demo Profile, Study Planner, Mistake Notebook, Bookmarks, Revision Notebook, Dashboard Analytics, Rule-Based Smart Revision | `localStorage` (`cp_users_v1`, `cp_session_v1`, `cp_state_v1`) |
| **Content Admin (Demo Panel)** | Manage Classes, Subjects, Textbooks, Chapters, Sections, Paragraphs, Topics, Questions, Bilingual Translations, Source Verification, Coverage Reports, Validated JSON Import/Export | `localStorage` (`cp_content_v1`) |

> **Security Note:** Frontend `localStorage` login is strictly a demonstration mechanism. Passwords are not stored in plaintext and no real authentication or sensitive PII protection is possible without a secure backend server.

---

## 3. Website Navigation & Page-by-Page Functionality

### Primary Navigation
1. **Home (`index.html`)** – Hero, global search, Class 6–12 selector, NCERT subjects, competitive exam categories, daily MCQ challenge, mock test launcher, topic-wise preview, planner preview, progress preview, features, FAQ, footer.
2. **NCERT Explorer**
   - `pages/classes.html` – Class 6–12 cards with real-time coverage meters.
   - `pages/subjects.html` – Subjects filtered accurately by selected class.
   - `pages/chapters.html` – Textbooks, chapters, sections, paragraphs, completion filters.
   - `pages/topic-details.html` – Topic & subtopic breakdown, definitions/formulas/activities/diagrams, source verification badge, coverage status, direct "Practice Topic" CTA.
3. **Practice & Testing**
   - `pages/question-bank.html` – 14-type MCQ Question Bank with multi-axis filters, search, bookmark, flag/report, bilingual explanations.
   - `pages/practice.html` – Interactive topic/daily quiz runner with instant feedback and mistake logging.
   - `pages/mock-test.html` – Configurable timed Mock Test Engine with question palette, review marking, clear response, timer, submit guard.
   - `pages/test-result.html` – Detailed score report, accuracy, time taken, topic breakdown, answer review.
4. **Smart Tools & Analytics**
   - `pages/dashboard.html` – Activity-driven KPIs, CSS progress charts, recent activity, quick actions.
   - `pages/revision.html` – Rule-based Smart Revision, Mistake Notebook (auto-logged), Revision Notebook (custom bilingual notes).
   - `pages/bookmarks.html` – Saved questions organized by class and subject.
   - `pages/study-planner.html` – Task CRUD, weekly calendar, daily goal, in-app revision reminders.
   - `pages/progress.html` – Deep analytics, chapter/subject coverage vs. mastery, mock history.
5. **Competitive Exams & Current Affairs**
   - `pages/competitive-exams.html` – Central Govt, State Govt, Entrance/Eligibility, Defence categories + NCERT mapping.
   - `pages/exam-details.html` – Exam overview, syllabus categories, roadmap, mapped NCERT chapters, official source & verification date.
   - `pages/current-affairs.html` – Sample static conceptual briefs clearly marked as sample demo entries.
6. **Account & Content Management**
   - `pages/login.html`, `pages/register.html`, `pages/profile.html` – Demo student onboarding & profile management.
   - `pages/admin.html` – Full NCERT Coverage Manager & Content Management Panel with validated JSON import/export and duplicate detection.

---

## 4. Frontend Architecture & Data Flow

```
+-------------------------------------------------------------------+
|                        HTML Pages (21 views)                      |
+---------------------------------+---------------------------------+
                                  |
                                  v
+-------------------------------------------------------------------+
|  app.js (Shell UI: Topbar, Sidebar, Language Switcher, Toasts)    |
|  router.js (Path resolution for root vs pages/, URL query state)  |
+---------------------------------+---------------------------------+
                                  |
          +-----------------------+-----------------------+
          v                       v                       v
+-------------------+   +-------------------+   +-------------------+
|   language.js     |   |   ncert-data.js   |   |    storage.js     |
| Bilingual EN / TE |   | Seed + JSON fetch |   | LocalStorage CRUD |
| Dict + Content ID |   | Classes->Topics-> |   | Validation & XSS  |
+-------------------+   | MCQs + Exams      |   | Sanitization      |
                        +---------+---------+   +---------+---------+
                                  |                       |
                                  v                       v
+-------------------------------------------------------------------+
|                     Domain Feature Modules                        |
| auth.js | content-manager.js | question-bank.js | quiz-engine.js  |
| mock-test.js | scoring.js | dashboard.js | analytics.js           |
| revision.js | bookmarks.js | competitive-exams.js | planner.js    |
| admin.js                                                          |
+-------------------------------------------------------------------+
```

### Script Loading Strategy
Classic ordered `<script defer>` tags under a clean `window.CP` namespace allow the application to run seamlessly both on **VS Code Live Server (`http://`)** and when opened directly via **`file://`**, without requiring Node build tools or bundlers.

---

## 5. LocalStorage Data Architecture

All keys are versioned and prefixed with `cp_` in `storage.js`:

- `cp_lang_v1`: Active UI & content language (`"en"` or `"te"`).
- `cp_content_v1`: Editable NCERT hierarchy (`classes`, `subjects`, `textbooks`, `chapters`, `sections`, `paragraphs`, `topics`), `questions`, `exams`, `currentAffairs`, `translationsOverrides`, `flaggedQuestions`.
- `cp_users_v1`: Demo student profile records (no plaintext passwords stored).
- `cp_session_v1`: Active demo session metadata (`userId`, `rememberMe`, `loginAt`).
- `cp_activity_v1`:
  - `attempts`: Per-question attempt logs (`questionId`, `topicId`, `isCorrect`, `selectedIndex`, `timestamp`, `mode`).
  - `mockResults`: Completed mock test summaries and per-question responses.
  - `bookmarks`: Array of saved `questionId`s.
  - `mistakes`: Map of `questionId -> { count, lastWrongAt, resolved }`.
  - `notes`: User revision notebook entries (`id`, `classId`, `subjectId`, `chapterId`, `topicId`, `title`, `bodyEn`, `bodyTe`, `updatedAt`).
  - `plannerTasks`: Study planner tasks (`id`, `title`, `subjectId`, `chapterId`, `topicId`, `date`, `startTime`, `durationMins`, `completed`).
  - `dailyGoal`: Target MCQs/day and streak dates (`activeDates[]`).
  - `completedTopics`: Manually or practice-verified completed `topicId`s.

---

## 6. NCERT Content & Complete Coverage Architecture

Strict 10-level hierarchy tracked in `content-manager.js`:

`Class → Subject → Textbook → Chapter → Section → Paragraph → Topic → Subtopic → Learning Concept → MCQ Questions`

### Coverage Computation Rules
1. A topic is **Pending Source Verification** if `sourceVerified !== true`.
2. A topic is **Incomplete** if `verifiedMcqCount === 0` or `verifiedMcqCount < requiredMcqs`.
3. **Duplicate Prevention:** Questions are normalized (lowercased, punctuation-stripped, whitespace-collapsed). Duplicates within the same topic/source are flagged and excluded from coverage counts.
4. **Chapter Completion:** `100%` is displayed **only** when every mapped topic/paragraph in that chapter has `sourceVerified === true`, `reviewed === true`, and meets its `requiredMcqs` threshold with approved, non-duplicate MCQs.
5. Missing content (unverified paragraphs, uncovered topics, pending MCQs) is surfaced explicitly in `topic-details.html`, `chapters.html`, and `admin.html`.

---

## 7. MCQ Architecture (14 Question Types)

Supported `questionType` values in `questions.json`:
`standard`, `conceptual`, `factual`, `definition`, `formula`, `numerical`, `statement`, `assertion_reason`, `match_following`, `case_based`, `diagram_based`, `map_based`, `true_false`, `fill_blank`.

Every question contains:
- `id`, `classId`, `subjectId`, `textbookId`, `chapterId`, `topicId`, `subtopicId`, `paragraphId`
- `questionType`, `difficulty` (`easy` | `medium` | `hard`)
- `prompt: { en, te }`, optional `context: { en, te }` (statements, assertion/reason, match pairs, case passage, diagram/map caption)
- `options: [{ en, te }, ...]` (4 options for standard MCQs, 2 for True/False)
- `correctIndex`
- `explanation: { en, te }` and `incorrectReasons: { en, te }`
- `sourceRef`, `sourceVerified`, `verificationStatus` (`approved` | `pending` | `flagged`), `published`, `isDemoSample`

---

## 8. English & Telugu Bilingual Architecture

- **UI Strings:** `data/translations.json` holds keyed UI strings (`nav.home`, `btn.startTest`, `label.accuracy`, etc.) for both `en` and `te`.
- **Content Strings:** Every NCERT node, exam object, and MCQ uses `{ en: "...", te: "..." }` paired under the exact same ID.
- **State Preservation:** `CP.lang.setLanguage(lang)` updates DOM `[data-i18n]` attributes and fires `cp:language-changed`. Running quizzes and mock tests re-render only text nodes while retaining `currentIndex`, `answers`, `markedForReview`, and `remainingSeconds`.

---

## 9. Competitive Exam Mapping Architecture

Categories:
1. **Central Government:** UPSC Civil Services, SSC CGL, SSC CHSL, SSC MTS, SSC GD, Banking PO, Banking Clerk, Railway NTPC, Railway Group D.
2. **State Government:** APPSC Group 1, APPSC Group 2, TSPSC Examinations, State Police Constable, State Police SI.
3. **Entrance & Eligibility:** NEET UG, JEE Main, JEE Advanced, CUET, CTET, AP TET.
4. **Defence:** NDA, CDS, AFCAT, Agniveer.

Each exam links directly to `ncertClassIds` and `ncertChapterIds`, enabling one-click filtered Practice or Mock Tests mapped to those NCERT foundations. Time-sensitive details (age limits, dates, vacancies) are explicitly omitted from hardcoded claims and linked to `officialSource` with `lastVerifiedDate`.

---

## 10. Responsive Design Strategy

- **Desktop (`>= 1024px`):** Fixed collapsible 260px left sidebar + 64px sticky top bar + fluid main workspace + optional 300px right context panel on dashboard/topic/test views.
- **Tablet (`768px – 1023px`):** Drawer-based sidebar, 2-column card grids, compact top bar.
- **Mobile (`<= 767px`):** Slide-over navigation drawer, single-column stacked cards, sticky bottom/top test controls, >= 44px tap targets, accessible question palette modal/drawer.

---

## 11. Development Phases Roadmap

1. **Phase 1:** Architecture, folder scaffolding, CSS design system (`variables`, `style`, `components`, `responsive`, `dashboard`, `exam`, `practice`).
2. **Phase 2:** Core engine (`storage.js`, `language.js`, `router.js`, `ncert-data.js`, `content-manager.js`, `app.js`) + `data/*.json`.
3. **Phase 3:** Home (`index.html`), Auth & Profile (`login`, `register`, `profile`), NCERT Explorer (`classes`, `subjects`, `chapters`, `topic-details`).
4. **Phase 4:** Question Bank, Practice Quiz, Mock Test Engine, Scoring & Result Review (`question-bank`, `practice`, `mock-test`, `test-result`).
5. **Phase 5:** Competitive Exams, Exam Details, Current Affairs (`competitive-exams`, `exam-details`, `current-affairs`).
6. **Phase 6:** Student Dashboard, Analytics, Smart Revision & Notebooks, Bookmarks, Study Planner, Admin Content Manager (`dashboard`, `progress`, `revision`, `bookmarks`, `study-planner`, `admin`).
7. **Phase 7:** Automated verification, accessibility & security audit, `README.md`.
