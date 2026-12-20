# Describe Image Trainer

A local-first React + TypeScript practice app for the Describe Image vocabulary and linkers from your LS course screenshots.

## Run locally

Requires Node.js 20.19+ or 22.12+.

```bash
npm install
npm run dev
```

Open the local URL printed by Vite (usually http://localhost:5173).

## Live app (GitHub Pages)

After pushing to `main` and enabling Pages (see below), the app is at:

**https://captainofflyingdutchman.github.io/describe-image-trainer/**

### One-time GitHub setup

1. Open the repo on GitHub → **Settings** → **Pages**.
2. Under **Build and deployment**, set **Source** to **GitHub Actions** (not “Deploy from a branch”).
3. Push to `main` or run the **Deploy to GitHub Pages** workflow manually under **Actions**.

Each push to `main` rebuilds and redeploys automatically.

## Features

- 58 phrases grouped by purpose: addition, emphasis, sequence, condition, contrast, paraphrasing, trends, variation and conclusion.
- Flashcards, multiple-choice and quick-recall modes.
- Filter by category, unreviewed cards, or missed cards.
- Mark phrases as known or needing practice.
- Progress is stored in this browser using localStorage.
- Shuffle and keyboard shortcuts: Space to reveal, arrow keys to navigate, H for a hint.

## Reset

Use **Reset progress** in the app to clear the saved known/missed progress in this browser.
