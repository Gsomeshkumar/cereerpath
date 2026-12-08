# CareerPath AI

**One Platform. Every Chapter. Every Topic. Every Exam.**

CareerPath AI is a responsive, bilingual (**English & తెలుగు**) frontend EdTech web application for **NCERT Classes 6–12 learning**, **14-type MCQ practice**, **timed competitive exam mock tests**, **honest NCERT coverage tracking**, and **rule-based smart revision** — built with pure **HTML5, CSS3, Vanilla JavaScript, and LocalStorage**.

> **Frontend Demo Notice:** This application has **no backend server, no database server, and no paid external AI APIs**. All user profiles, attempts, mock test history, notes, planner tasks, and admin content edits are persisted locally in your browser's `localStorage`.

---

## Key Features

- **NCERT Hierarchy Explorer (Classes 6–12):** Drill down from `Class → Subject → Textbook → Chapter → Section → Paragraph → Topic → Subtopic → Concepts → MCQs`. Subjects are scoped accurately per class.
- **NCERT Complete Coverage Manager:** Enforces strict verification rules — topics without verified source content or approved non-duplicate MCQs never show `100%` coverage, and missing items are explicitly listed.
- **14 MCQ Formats (English & Telugu):** Standard, Conceptual, Factual, Definition, Formula, Numerical, Statement-Based, Assertion & Reason, Match the Following, Case-Based, Diagram-Based, Map-Based, True/False, and Fill in the Blanks.
- **Live Language Switcher (`EN` / `తెలుగు`):** Centralized translation dictionary + paired content IDs preserve active quiz/test state, selected answers, and countdown timers when switching languages.
- **Timed Mock Test Engine:** Configurable by Class, Subject, Chapter, Topic, Exam, Difficulty, Question Count, and Duration with Question Palette, Mark for Review, Clear Response, Submit Confirmation, anti-double-submit protection, and detailed Answer Review (`pages/test-result.html`).
- **Competitive Exams Module:** Covers Central Govt (UPSC, SSC, Banking, Railway), State Govt (APPSC, TSPSC, State Police), Entrance/Eligibility (NEET, JEE, CUET, CTET, AP TET), and Defence (NDA, CDS, AFCAT, Agniveer) with NCERT mappings and official portal links (no fabricated dates, age limits, or vacancies).
- **Rule-Based Smart Revision & Notebooks:** Deterministic weak-topic & uncompleted-topic queue, automatic **Mistake Notebook**, and bilingual **Revision Notebook**.
- **Daily Newspaper & Current Affairs (`pages/daily-newspaper.html`):** 12 bilingual categories (National, International, AP, Telangana, Schemes, S&T, Economy, Sports, Awards, Environment, Important Days, Daily MCQs), Top 10 Headlines, date archive, bookmarking, sharing, PDF print digest, and `CP.newspaper.apiAdapter` stub.
- **Government & Private Job Notifications (`pages/job-notifications.html`):** Sample demo recruitment portal with qualification (`10th`–`PhD`), state, department, sector, and status (`Open`/`Upcoming`/`Closed`) filters, last-date alerts, bookmarking, application tracking, and `CP.jobs.apiAdapter` stub.
- **Competitive Exams Syllabus Library (`pages/exam-syllabus.html`):** 9 exam categories (UPSC, SSC, Banking, Railway, AP, TS, Defence, Teaching, Entrance) with Prelims/Mains accordions, exam patterns, negative marking info, honest topic completion tracking, bookmarks, and syllabus PDF print.
- **Student Dashboard, Analytics & Study Planner:** Activity-driven KPIs across NCERT, MCQs, Interviews, Communication, Coding, Career, and Revision; Daily/Weekly/Monthly timetables, missed task tracking, Exam Countdown, Focus & Pomodoro timer, CSS progress charts, Bookmarks manager, and Export/Reset demo data controls.
- **Notes & Revision System (`pages/revision.html`):** Personal, Subject, Chapter, Topic, Important Questions, Formula, Definition, and Vocabulary notebooks; Digital Flashcards flip mode; Revision Checklist & Quick Revision Mode in English & Telugu.
- **Mock Interview System (`pages/mock-interview.html`):** 17 categories (HR, Technical, Python, Java, HTML, CSS, JS, Django, SQL, DBMS, Communication, GD, Govt, Banking, UPSC, Campus, Fresher) with optional browser audio recording, sample answers, criteria, and transparent rule-based feedback.
- **Learning Resource Library (`pages/resource-library.html`):** Verified NCERT/DIKSHA/ePathshala/UPSC/NTA portals and in-app study sheets without fabricated PDF links.
- **Job & Career Preparation (`pages/career-prep.html`):** Job role explorer, roadmaps, resume & cover letter builder, portfolio builder, placement checklist, and job application tracker.
- **Communication & Personality (`pages/communication.html`):** 12 modules (Spoken English, Grammar, Daily Vocabulary, Telugu-to-English, Pronunciation via browser SpeechSynthesis, GD, Emails, Confidence) + interactive quiz.
- **Coding & Technical Skills (`pages/coding-skills.html`):** 11 tracks (HTML, CSS, JS, Python, Java, SQL, Django, DBMS, Git/GitHub, Web Dev, Problem Solving) with safe text-draft exercises (no `eval()`), MCQs, and portfolio checklist.
- **Doubt Solver & Recommendations (`pages/doubt-solver.html`):** Sample concept bank matcher with NCERT topic/MCQ recommendations and a `CP.doubtSolver.apiAdapter` stub for future AI API integration.
- **Study Groups & Community (`pages/study-groups.html`):** Create/join local demo groups, shared notes, discussion board, group quiz, and leaderboard.
- **Scholarships & Colleges (`pages/scholarships-colleges.html`):** Verified official scholarship portals, college/course finder, side-by-side comparison, and bookmarks.
- **Admin Content Management Panel:** Add/edit/delete/publish/approve/flag chapters, topics, questions, and Telugu overrides; duplicate question detection; validated JSON import & export.

---

## Technology Stack

- **HTML5** (Semantic accessible markup, skip-links, ARIA attributes)
- **CSS3** (Custom properties design system, responsive Flexbox & CSS Grid, CSS-only charts)
- **Vanilla JavaScript (ES5/ES6+ compatible)** (`window.CP` modular namespace, zero frameworks/bundlers)
- **Browser `localStorage`** (Versioned `cp_*_v1` keys with XSS sanitization and schema validation)

---

## Folder Structure

```text
CareerPath-AI/
├── index.html
├── ARCHITECTURE.md
├── README.md
├── pages/
│   ├── login.html
│   ├── register.html
│   ├── dashboard.html
│   ├── classes.html
│   ├── subjects.html
│   ├── chapters.html
│   ├── topic-details.html
│   ├── question-bank.html
│   ├── practice.html
│   ├── mock-test.html
│   ├── test-result.html
│   ├── revision.html
│   ├── current-affairs.html
│   ├── competitive-exams.html
│   ├── exam-details.html
│   ├── exam-syllabus.html
│   ├── daily-newspaper.html
│   ├── job-notifications.html
│   ├── study-planner.html
│   ├── progress.html
│   ├── profile.html
│   ├── admin.html
│   ├── mock-interview.html
│   ├── resource-library.html
│   ├── career-prep.html
│   ├── communication.html
│   ├── coding-skills.html
│   ├── doubt-solver.html
│   ├── study-groups.html
│   └── scholarships-colleges.html
├── css/
│   ├── variables.css
│   ├── style.css
│   ├── components.css
│   ├── responsive.css
│   ├── dashboard.css
│   ├── exam.css
│   └── practice.css
├── js/
│   ├── app.js
│   ├── router.js
│   ├── storage.js
│   ├── language.js
│   ├── auth.js
│   ├── dashboard.js
│   ├── ncert-data.js
│   ├── content-manager.js
│   ├── question-bank.js
│   ├── quiz-engine.js
│   ├── mock-test.js
│   ├── scoring.js
│   ├── analytics.js
│   ├── revision.js
│   ├── competitive-exams.js
│   ├── exam-syllabus.js
│   ├── daily-newspaper.js
│   ├── job-notifications.js
│   ├── planner.js
│   ├── admin.js
│   ├── mock-interview.js
│   ├── resource-library.js
│   ├── career-prep.js
│   ├── communication.js
│   ├── coding-skills.js
│   ├── doubt-solver.js
│   ├── study-groups.js
│   └── scholarships-colleges.js
├── data/
│   ├── classes.json
│   ├── subjects.json
│   ├── chapters.json
│   ├── topics.json
│   ├── questions.json
│   ├── exams.json
│   └── translations.json
└── assets/
    ├── images/
    │   ├── logo.svg
    │   └── hero-illustration.svg
    ├── icons/
    │   └── favicon.svg
    └── fonts/
        └── README.md
```

---

## How to Run Locally in VS Code (Live Server)

1. Open **Visual Studio Code** and choose **File → Open Folder...** selecting this project folder (`cerrrer path`).
2. Install the **Live Server** extension (`ritwickdey.LiveServer`) from the VS Code Extensions marketplace if not already installed.
3. Open `index.html` and click **Go Live** in the bottom-right status bar (or right-click `index.html` → **Open with Live Server**).
4. Your browser will open `http://127.0.0.1:5500/index.html`.

*(Alternative: Run `python -m http.server 8080` in the project directory and visit `http://localhost:8080/index.html`. Opening `index.html` directly via `file://` also works thanks to the bundled offline fallback in `js/ncert-data.js`.)*

---

## How to Add NCERT Content & Import MCQs

### Option A: Using the Admin Panel (`pages/admin.html`)
1. Open **Admin & Coverage** from the sidebar.
2. **Coverage Dashboard:** Audit pending sources, uncovered topics, and question counts.
3. **Manage Chapters & Topics:** Add new chapters/topics, toggle `Verified` vs `Pending`, or `Publish`/`Unpublish`.
4. **Manage Questions:** Add bilingual (`EN` / `TE`) MCQs with source paragraph mapping, explanation, and difficulty. Duplicate normalized prompts are automatically blocked.
5. **Import / Export JSON:** Paste or upload a `.json` array of question objects. The importer strictly validates schema fields, rejects unsafe keys, skips duplicates, and persists valid items to LocalStorage.

### Option B: Editing Seed JSON Files (`data/*.json`)
Edit `data/chapters.json`, `data/topics.json`, `data/questions.json`, or `data/exams.json`. If you have already loaded the site previously, click **Reset Demo Data** in `pages/progress.html` so the app re-seeds LocalStorage from the updated JSON files.

---

## Current Frontend Limitations & Security Notes

1. **Authentication:** Demo Login/Registration (`pages/login.html`, `pages/register.html`) uses browser `localStorage` and a non-cryptographic check token. **It is NOT secure authentication** and must never store real passwords or sensitive student PII.
2. **Persistence Scope:** Data lives only in the current browser on the current device. Clearing site data resets everything unless exported via JSON.
3. **Notifications & Reminders:** Study Planner reminders appear inside the open app only; background push notifications require a service worker and backend push server.
4. **Sample Content:** Included NCERT units, MCQs, and Current Affairs briefs are sample demo content; official exam dates, vacancies, and age limits are intentionally not hardcoded.

---

## Future Backend Integration Plan

1. **Authentication & RBAC:** Replace `auth.js` with OAuth2 / JWT + bcrypt/argon2 password hashing on a backend API (Node/Express, Django, or FastAPI).
2. **Relational / Document Database:** Move `data/*.json` and `cp_activity_v1` into PostgreSQL (chapters, paragraphs, questions, attempts, user profiles).
3. **Editorial Workflow API:** Persist source PDF/page citations, editorial review audit logs, and role-gated publishing in `admin.html`.
4. **Scheduled Reminders & Sync:** Add Web Push / email study reminders and cross-device progress sync.
