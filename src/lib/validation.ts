import { z } from "zod";
export const workloadLineSchema = z.object({
  id: z.string().optional(),
  name: z.string().min(1).max(80).default("Workload"),
  provider: z.string().min(1),
  model: z.string().min(1),
  requestsPerMonth: z.number().int().positive().max(1_000_000_000),
  inputTokens: z.number().int().nonnegative().max(10_000_000),
  outputTokens: z.number().int().nonnegative().max(10_000_000),
  taskType: z.enum(["chat","classification/extraction","summarisation","code generation","RAG/Q&A","agentic/multi-step"]),
  quality: z.enum(["must stay frontier","good enough is fine","cheapest that works"]),
  repeatedInputShare: z.number().min(0).max(1),
  batchEligibleShare: z.number().min(0).max(1)
});
export const intakeSchema = z.object({ workloads: z.array(workloadLineSchema).min(1).max(20) });
