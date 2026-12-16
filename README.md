# HolaSeva

Connects farmers with nearby farm machinery owners and service providers.

**Target users:** farmers who need machinery or drone services.

## Features
- Search, filter, sort and compare providers
- Create, view, edit and cancel service requests (CRUD)
- Village group demand pooling
- AI smart booking (Google Gemini): describe the need in your own words; it fills the form and recommends a provider

## Tech
Next.js (App Router), React hooks, Context API, Tailwind CSS, REST API routes, optional MongoDB.

## Run locally
    npm install
    cp .env.example .env.local   # add your GEMINI_API_KEY
    npm run dev

## Deploy on Vercel
1. Push this folder to a GitHub repository.
2. Import the repository in Vercel.
3. Add `GEMINI_API_KEY` and `MONGODB_URI` under Environment Variables, then deploy.

Without `MONGODB_URI`, data is held in server memory and will be lost on restarts and may differ between requests on serverless hosting.

## Limitations
- Provider and group data are samples.
- No login: anyone can see, edit or cancel requests. Use test data only.
- No rate limit on the AI route.
- Provider registration is not built.

## Screenshots
See the `screenshots` folder.
