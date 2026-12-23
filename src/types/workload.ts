export type TaskType = "chat" | "classification/extraction" | "summarisation" | "code generation" | "RAG/Q&A" | "agentic/multi-step";
export type QualityRequirement = "must stay frontier" | "good enough is fine" | "cheapest that works";
export interface WorkloadLine {
  id: string;
  name: string;
  provider: string;
  model: string;
  requestsPerMonth: number;
  inputTokens: number;
  outputTokens: number;
  taskType: TaskType;
  quality: QualityRequirement;
  repeatedInputShare: number;
  batchEligibleShare: number;
}
export interface ModelPrice {
  provider: string; model: string; tier: "frontier" | "mid" | "small";
  inputPerMillion: number; outputPerMillion: number;
  cacheReadPerMillion?: number; cacheWritePerMillion?: number;
  batchDiscount?: number; tasks: TaskType[];
  source: string; checked: string;
}
export interface LeverResult { name: string; savings: number; explanation: string }
export interface LineResult {
  line: WorkloadLine; currentCost: number; optimizedCost: number;
  recommendedModel: string; recommendationReason: string;
  alternatives: ModelPrice[]; levers: LeverResult[];
}
export interface CostReport {
  lines: LineResult[]; currentMonthly: number; optimizedMonthly: number;
  monthlySavings: number; annualSavings: number; savingsPercent: number;
}
