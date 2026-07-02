# Omega-Factory Intelligence Engine – Real Data Edition

[![Deploy to Netlify](https://www.netlify.com/img/deploy/button.svg)](https://app.netlify.com/start/deploy?repository=https://github.com/trevsairtalk/omega-factory-engine)

This repository uses real permit data from the Texas TABS portal.
It discovers active commercial construction projects, enriches entities with OSINT, and generates sellable intelligence assets.

## Setup

1. Clone this repo.
2. Install dependencies: `npm install`.
3. Set environment variables (copy `.env.example` to `.env`).
4. Run the scraper to get live data: `npm run scrape`.
5. Run locally: `netlify dev`.
6. Deploy: click the button above or use `netlify deploy --prod`.

## Features

- Daily automated scraping via GitHub Actions.
- Entity enrichment using Groq LLM (extracts address, valuation, contractor, RAS, etc.).
- Product generation: Brief (PDF), Dossier (PDF), Contact Matrix (CSV).
- Buyer ecosystem matching with sales outreach scripts.

## Copilot Usage

- Ask Copilot to write new Netlify functions by typing `// @copilot ...`.
- Ask Copilot to add new entity enrichment sources.
