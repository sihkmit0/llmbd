# Architecture

```mermaid
flowchart TD
  A[Browser landing page] --> B[Workload form / localStorage]
  B --> C[POST /api/parse]
  C --> D[LLM structured JSON]
  D --> E[Zod validation]
  E --> B
  B --> F[Deterministic cost engine]
  F --> G[Results dashboard + chart]
  G --> H[POST /api/reports]
  H --> I[(Supabase reports)]
  I --> J[Public /report/id]
  G --> K[Lead capture endpoint]
  K --> L[(Supabase leads)]
  K --> M[Resend email]
```

## Data flow

Plain-English input is sent to a server route. The route asks the LLM for JSON, validates it with Zod, and returns structured workload lines for user review. The deterministic TypeScript cost engine then calculates costs and optimization levers. The LLM never calculates prices or savings.

## Stack choice

Next.js + TypeScript provides a typed full-stack application and server routes. Tailwind and lightweight custom CSS support responsive UI. Recharts renders the lever breakdown. Zod validates external data. Supabase stores reports/leads; Resend sends transactional email.

## Cost and latency bounds

The parse endpoint limits input length to 5,000 characters and applies a basic per-instance request throttle. Production must add a shared rate limiter and a persistent daily token/cost ledger that rejects requests once the configured $5 daily budget is reached. Use a small model, short output limits and a request timeout.

## Scaling to 10,000 reports/day

Move rate limiting and daily spend accounting to Redis, use a connection-pooled Postgres service, add database indexes and retention policies, cache pricing snapshots, move email to a queue, add observability and error tracking, and load-test serverless concurrency. Public report reads should use a narrow, privacy-safe projection.
