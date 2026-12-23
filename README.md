# Meterline — LLM Cost Optimizer

A free workload estimator for engineers and founders who want to understand LLM API spend and compare deterministic optimization scenarios. The app supports manual entry, optional AI-assisted plain-English extraction, model comparisons, a savings chart, and optional Supabase-backed public reports.

## Quick start

```bash
npm install
cp .env.example .env.local
npm run dev
```

Open http://localhost:3000. Manual calculations work without API credentials. Configure `OPENAI_API_KEY` to enable the LLM extraction route. Configure Supabase and Resend for persistent reports and email.

## Environment variables

See `.env.example`. Never commit `.env.local` or expose service-role keys in browser code.

## Tests

```bash
npm test
npm run typecheck
npm run build
```

## Deployment

Import the GitHub repository into Vercel, set the environment variables in Project Settings → Environment Variables, and deploy.

## Screenshots and demo

Add at least three genuine screenshots from your running application under `public/screenshots/` and embed them here before submission. Record and link a real demo video. Do not claim screenshots or a video exist until you create them.

## Decisions

1. Next.js App Router keeps UI and server endpoints in one deployable project.
2. TypeScript and Zod validate user and LLM data before calculations.
3. Cost calculations are deterministic code; the LLM is only used for intake parsing.
4. Browser localStorage preserves an in-progress form without requiring login.
5. Supabase and Resend are optional integrations so the calculator can be tried without account setup.

## Limitations to address before submission

- Verify every model price and availability against official pricing pages; update `PRICING_SOURCES.md` and `src/lib/pricing.ts` with the check date.
- Expand the model catalog to flagship, mid-tier and smallest current models for every required provider.
- Validate task-specific model quality tiers with public benchmarks and cite them in `MODEL_TIERS.md`.
- Add a production-grade shared rate limiter (e.g. Upstash/Redis). The included in-memory limiter is per-instance and resets on restart.
- Implement a real daily LLM budget ledger before enabling a production AI key. The sample has request rate limits but does not guarantee the assignment's $5/day hard spend cap.
- Complete lead capture UI and link the report ID to the form before submission.
- Add automated tests for cache/batch eligibility and pricing edge cases beyond the starter tests.
- Complete three real customer conversations; never fabricate them.
