# ConjuLingo AI

A French conjugation flashcard app for College Exemption Exam prep, covering 15 tenses/moods with AI-generated practice cards (Gemini API), flip flashcards, a typing quiz mode, and text-to-speech pronunciation.

## Setup

```bash
npm install
npm run dev
```

Then open the printed local URL (usually `http://localhost:5173`).

To build for production:

```bash
npm run build
npm run preview
```

## Adding your Gemini API key

This app calls the Gemini API directly from the browser. Copy `.env.example`
to a new file named `.env.local` in the project root, then fill in your key:

```
VITE_GEMINI_API_KEY=your_actual_key_here
```

`.env.local` is git-ignored, so your key never gets committed. Vite loads it
automatically and exposes it to the app via `import.meta.env.VITE_GEMINI_API_KEY`.
Restart `npm run dev` after creating or editing this file.

## Project Structure

```
conjulingo-ai/
├── index.html                  # Vite HTML entry point
├── package.json
├── vite.config.js
├── tailwind.config.js
├── postcss.config.js
└── src/
    ├── main.jsx                 # React root mount
    ├── App.jsx                  # Top-level state & layout orchestration
    ├── index.css                 # Tailwind directives + custom card-flip/scrollbar CSS
    ├── data/
    │   ├── tenses.js             # 15 tenses: rules, usage, endings, formulas, tips
    │   └── categories.js         # Exam topic categories & their AI prompts
    ├── utils/
    │   ├── geminiApi.js          # Gemini API calls (flashcard generation, AI coach)
    │   └── speech.js             # Browser speech synthesis helper
    └── components/
        ├── Sidebar.jsx           # Branding, custom verb form, category filter, tense list
        ├── CustomVerbForm.jsx    # "Practice Any Verb" AI input
        ├── CategoryFilter.jsx    # Exam topic dropdown
        ├── TenseSelector.jsx     # Grouped tense picker buttons
        ├── RulesPanel.jsx        # Rule summary / usage guide / endings reference tab
        ├── PracticePanel.jsx     # Mode toggle, score, loading/error states, deck view
        ├── Flashcard.jsx         # Flip card (front/back) with TTS + AI coach trigger
        ├── QuizMode.jsx          # Typing quiz with accent toolbar + feedback
        ├── CardNavigation.jsx    # Prev / Next / New Deck controls
        └── AiCoachModal.jsx      # AI Grammar Coach explanation modal
```

## Notes

- Tailwind is configured via `tailwind.config.js` with the same pastel palette
  and fonts used in the original single-file version.
- All behavior (pronoun rotation prompt engineering, verb exclusion memory,
  card flip animation, speech synthesis elision cleanup) is preserved exactly
  as in the original file — only the code organization changed.
