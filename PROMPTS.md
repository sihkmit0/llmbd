# Prompts

## Workload extraction prompt

The server prompt is in `src/app/api/parse/route.ts`. It asks the model to return JSON containing a `workloads` array, restricts provider/model choices to the local catalog, limits task and quality enums, and tells the model to use conservative defaults where details are absent.

## Output schema

The authoritative Zod schema is `src/lib/validation.ts`. It validates:
- Provider and model strings
- Positive request count
- Non-negative token counts
- Supported task and quality enums
- Repeated input and batch shares between 0 and 1
- One to twenty workload lines

## Why this design

The prompt performs extraction only. The user reviews and edits extracted values before calculation. The deterministic cost engine is separate from the LLM.

## What failed

[After testing, document a real failing input/output and the prompt/schema change you made.]
