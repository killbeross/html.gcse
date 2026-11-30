# Quantum GCSE // Matthew's Personalised Revision Hub

Welcome to **Quantum GCSE**, a sleek, futuristic, and scientifically designed revision command centre built specifically for **Matthew** to master his GCSE examinations.

---

## 🚀 Quick Launch

You can run the app with one click or via command line:

### Option 1: One-Click Launch (Windows)
Double-click `start-app.bat` inside this folder:
```
C:\Users\milkd\.gemini\antigravity\scratch\matthew-gcse-app\start-app.bat
```
This automatically launches the production server and opens the app in your default browser at `http://localhost:5173`.

### Option 2: Terminal Command
```powershell
cd C:\Users\milkd\.gemini\antigravity\scratch\matthew-gcse-app
npm run preview
```

---

## 🔬 Core Tools & Features

### 1. Welcome Landing Page ("Hello, Matthew")
- **Personalized Hero Banner**: Welcoming greeting tailored for Matthew.
- **GCSE 2027 Countdown Telemetry**: Real-time ticker counting down to exams in days, hours, minutes, and seconds.
- **Key Metrics HUD**: Track average predicted grade, past papers completed, flashcards memorized, and active daily streak.
- **Sci-Fi Ambient Background**: Animated quantum node constellation with smooth glow transitions.

### 2. Sleek Burger Menu (Tool Selection Drawer)
Click the hamburger icon in the top left of the navbar or press `Escape` to toggle the futuristic drawer menu, providing instant access to all 5 core tools:
1. **Past papers**
2. **Revision AI**
3. **Quizzes**
4. **Flashcards**
5. **Videos**

---

### 3. Past Papers & Instant AI Marking
- **All 8 Required Subjects & Exam Boards from 2018 onwards**:
  - **OCR Mathematics** (J560 Higher)
  - **OCR Further Mathematics** (FSMQ 6993)
  - **OCR Computer Science** (J277)
  - **AQA Triple Science** (Biology 8461, Chemistry 8462, Physics 8463)
  - **AQA Religious Studies** (8062: Christianity & Hinduism, Themes)
  - **Edexcel German** (1GN0 Higher)
  - **AQA History** (8145)
  - **AQA English Language & Literature** (8700 & 8702)
- **Interactive Grade Trajectory Graph**: Visual SVG line & area chart displaying Matthew's grade progression (Grade 9 down to 1) over time, with benchmark lines for Grade 9, 8, 7, and 5.
- **Completion Checkbox & Grade Calculator**:
  - Check the box next to any paper to mark it as completed.
  - Automatically prompts Matthew to enter his percentage (or marks achieved).
  - Evaluates the score against official subject grade boundary tables and assigns the GCSE grade (e.g. Grade 9, Grade 8).
  - Triggers celebratory confetti upon achieving Grade 8 or Grade 9.
- **Instant AI Past Paper Marker**:
  - Click **"AI Scan & Mark Past Paper"**.
  - Capture written working via **Webcam** or **Upload photos/scans** (or test with preloaded specimen scripts).
  - Neural OCR simulation reads student handwriting, correlates against official exam board mark schemes, and generates:
    - **Total Marks Awarded & GCSE Grade**
    - **Trends of Shortcomings & Deductions** (categorized by severity, marks lost, and exact markscheme clause)
    - **Targeted Revision Focus Areas**
    - **Question-by-Question OCR & Examiner Comments breakdown**
    - One-click button to save the mark directly to Matthew's Trajectory Graph!

---

### 4. Interactive Topic Quizzes (10 to 100 Questions)
- **Topic Selection**: Filter by individual curriculum topics or test across all modules.
- **Custom Question Count**: Slider and presets to select **10 to 100 questions** based on Matthew's choice.
- **Real-Time Right-Answer Feedback**:
  - Immediately reveals the correct answer upon selection.
  - Shows comprehensive exam board explanations and key technical markscheme keywords.
- **Post-Quiz Telemetry Report**: Score, accuracy %, predicted grade, and recommendations.

---

### 5. Spaced-Repetition Flashcards
- **Topic-Organised**: Flashcard decks pre-loaded with high-yield formulas, quotes, definitions, and rules for all subjects.
- **Practice Mode**: 3D interactive flipcard animation with "I Know This" vs "Review Again" buttons to build long-term retention.
- **Custom Flashcard Creator**: Modal allowing Matthew to easily create new cards organized by subject and topic.

---

### 6. Revision AI Companion
- **Multi-Subject AI Tutor**: Ask general and spec-specific questions about any topic.
- **Step-by-Step Reasoning**: Delivers proofs, equation derivations, and Grade 9 essay structures.
- **Text-to-Speech (TTS)**: Listen to explanations aloud with the "Listen" button.
- **One-Click Flashcard Converter**: Turn any AI explanation into a flashcard.

---

### 7. Curated Video Lessons & Synchronized Notes
- Curated video library from top UK GCSE educators:
  - *FreeScienceLessons* & *Cognito* (Triple Science)
  - *Craig 'n' Dave* (OCR Computer Science)
  - *The GCSE Maths Tutor* & *Corbettmaths* (OCR Maths & Further Maths)
  - *Ben Wardle* & *Mr McManners* (AQA RS)
  - *Mr Bruff* (AQA English)
  - *Herr Antrim* (Edexcel German)
- **Synchronized Note-Taking Pad**: Take notes in real-time while watching videos; notes are saved automatically to local memory.

---

## 💾 Data Persistence

All past paper scores, grades, custom flashcards, quiz history, and video notes are safely stored in the browser's `localStorage` under Matthew's profile, ensuring progress is never lost between sessions.
