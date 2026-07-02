# Copilot Instructions – Omega-Factory Engine

This repository implements a construction intelligence arbitrage system.

## Architecture

- **Frontend**: React + Tailwind (in `/frontend`). Uses Supabase for real-time data.
- **Backend**: Netlify Serverless Functions (in `/functions`).
- **Database**: Supabase (PostgreSQL).
- **LLM**: Groq (Mixtral).
- **Scraping**: Node.js scripts.

## Code Style

- Use ES modules (import/export).
- Prefer async/await.
- Keep functions small and focused.
- Add JSDoc comments.

## Environment Variables

All secrets are passed via Netlify environment variables.

## Copilot Shortcuts

Type `// @copilot` followed by a request.
