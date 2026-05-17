# NexEd - Career Intelligence Platform

NexEd is a React learning and career-planning dashboard for students and early-career learners. It helps users track skills, explore career roadmaps, complete learning resources, review progress, join study groups, and compare progress on a leaderboard.

## Features

- User registration and login for the browser-based demo
- Career assessment flow with role suggestions
- Skill tracking with levels and progress scoring
- Curated learning resources and career roadmaps
- Progress dashboard with learning stats and badges
- Community study groups and mock leaderboard data
- Responsive dark UI built with React, Vite, Tailwind CSS, Framer Motion, and Lucide icons

## Tech Stack

- React 19
- Vite
- Tailwind CSS
- React Router
- Framer Motion
- Lucide React
- Browser localStorage for demo persistence

## Security And Privacy Notes

This project does not include backend services, private API keys, or environment secrets. Demo user data is stored in the browser through `localStorage`, so it is suitable for portfolio/demo use and local testing, not production authentication.

Before publishing, make sure these stay out of Git:

- `node_modules/`
- `dist/`
- `.env` and `*.local` files
- Any real API keys, service credentials, or private configuration

## Getting Started

### Prerequisites

- Node.js 20 or newer
- npm

### Installation

```bash
npm install
```

### Run Locally

```bash
npm run dev
```

Open the local URL printed by Vite, usually `http://localhost:5173`.

### Build For Production

```bash
npm run build
```

### Preview Production Build

```bash
npm run preview
```

### Lint

```bash
npm run lint
```

## Project Structure

```text
public/             Static public assets
src/assets/         Image and SVG assets
src/components/     Reusable UI, layout, and shared components
src/context/        Auth and app state providers
src/data/           Career and resource data
src/pages/          Route-level screens
src/routes/         Route guards
src/utils/          Storage, scoring, assessment, and seed helpers
```

## Push To GitHub

Run these commands from the project folder:

```bash
git init
git branch -M main
git status
git add .
git commit -m "Initial commit"
git remote add origin https://github.com/YOUR_USERNAME/YOUR_REPOSITORY.git
git push -u origin main
```

Replace `YOUR_USERNAME` and `YOUR_REPOSITORY` with your GitHub username and repository name.

If the remote already exists, update it with:

```bash
git remote set-url origin https://github.com/YOUR_USERNAME/YOUR_REPOSITORY.git
git push -u origin main
```

## License

This project is currently unlicensed. Add a license file before publishing if you want to define how others may use the code.
