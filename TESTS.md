# Tests

Run with `npm test`.

| File | Coverage |
|---|---|
| tests/cost-engine.test.ts | Token cost arithmetic |
| tests/cost-engine.test.ts | Non-negative optimized cost |
| tests/cost-engine.test.ts | Monthly report total |
| tests/cost-engine.test.ts | Annual savings calculation |
| tests/cost-engine.test.ts | Task-compatible alternatives |
| tests/cost-engine.test.ts | No cache savings when repeated share is zero |
| tests/cost-engine.test.ts | Sequential levers do not exceed current cost |
| tests/cost-engine.test.ts | Routing is not applied to chat |
| tests/validation.test.ts | Valid LLM output accepted |
| tests/validation.test.ts | Invalid repeated share rejected |
| tests/validation.test.ts | Unsupported task rejected |

Add tests for provider-specific pricing rules, model downgrade boundaries, zero-token workloads, missing prices, malformed API payloads and rate-limit behavior before final submission.
