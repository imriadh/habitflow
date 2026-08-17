# HabitFlow 🌱

A clean, minimal habit tracker that helps you stay consistent — with an AI coach in your pocket.

Track daily habits, build streaks, and get personalized motivation powered by Groq (Llama 3.1).

## Features

- 🔐 Email/password authentication (Supabase Auth)
- ✅ Full CRUD for habits
- 📅 One-tap daily completion with duplicate prevention (enforced at the database level)
- 🔥 Streak calculation and dashboard stats
- 🤖 AI Habit Coach — personalized tips based on your last 7 days (Groq + Llama 3.1)
- 📱 Mobile-first responsive design in pure CSS

## Tech Stack

| Layer      | Technology                         |
| ---------- | ---------------------------------- |
| Frontend   | React + Vite                       |
| Backend/DB | Supabase (PostgreSQL + Auth + RLS) |
| AI         | Groq API (llama-3.1-8b-instant)    |
| Styling    | Pure CSS                           |
| Deployment | Vercel                             |

## Live Demo

[Your Vercel URL here]

## Screenshots

_Add 2–3 screenshots: Dashboard, Habits page, AI tip in action_

## Architecture

- `src/services/` — all external calls (Supabase, AI). Components never fetch directly.
- `src/features/` — feature-based UI + custom hooks (`useHabits`, `useHabitCoach`)
- `src/utils/` — pure functions (streak calculation, date helpers)
- `api/coach.js` — serverless function that keeps the AI key out of the browser

Security notes:

- Row Level Security (RLS) ensures users can only access their own data.
- The unique constraint `(habit_id, completed_date)` prevents double completion at the database level.
- The Groq API key lives only in the serverless function, never in the frontend bundle.

## Run Locally

```bash
npm install
npm run dev
```
