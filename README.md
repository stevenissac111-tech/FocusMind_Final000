# FocusMind

A responsive React + Vite study companion with a focus timer, tasks, grade-based subjects, progress, eight achievement badges, Arabic/English UI, light/dark themes, local backup, and Flashcards.

## Run locally

1. Install Node.js (LTS).
2. Open this folder in a terminal.
3. Run `npm install`.
4. Run `npm run dev`.
5. Open the local URL printed by Vite.

## Flashcards

- Create separate decks and optionally assign each deck to a school subject.
- Add, edit, and delete question/answer cards.
- Click a card to flip between the question and answer.
- Use Previous and Next to review the deck.
- Decks and cards are saved in this browser automatically.

## Sounds

- FocusMind plays a short bell the first time you interact with the page in a browser session. Browsers block sound autoplay before a user gesture, so the bell starts on the first click or key press.
- When the focus timer reaches zero, it plays a longer sustained timer-finished alert.

## Data and privacy

- No login or account is required.
- Student profile, tasks, sessions, rewards, and flashcards are stored locally in the browser using localStorage. Export a backup before changing devices or clearing browser data.

## Build

Run `npm run build` to create the production site in `dist/`.


## AI Teacher setup (Vercel)

The AI Teacher uses a server-side Vercel Function at `/api/teacher`. The OpenAI API key is never stored in the browser bundle.

1. Deploy this project to Vercel.
2. In Vercel Project Settings → Environment Variables, add `OPENAI_API_KEY` with your own OpenAI API key.
3. Redeploy the project after adding the variable.
4. Open **AI Teacher**, choose a subject and help mode, and ask a question.

An OpenAI API account and API billing/credits may be required separately from a ChatGPT subscription. Do not paste your API key into the app's frontend code, chat, or a public repository. If you run only `npm run dev`, the `/api/teacher` endpoint is not provided by the Vite dev server; deploy to Vercel or configure a local serverless-function emulator to use this feature.
