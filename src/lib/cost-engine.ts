import { CostReport, LineResult, ModelPrice, WorkloadLine } from "@/types/workload";
import { PRICING } from "./pricing";

const money = (n:number) => Math.round(n * 10000) / 10000;
export function baseCost(line: WorkloadLine, price: ModelPrice): number {
  return (line.requestsPerMonth * line.inputTokens / 1_000_000) * price.inputPerMillion
    + (line.requestsPerMonth * line.outputTokens / 1_000_000) * price.outputPerMillion;
}
function tierRank(t: ModelPrice["tier"]) { return t === "frontier" ? 3 : t === "mid" ? 2 : 1; }
function candidates(line: WorkloadLine, prices: ModelPrice[]) {
  const current = prices.find(p => p.model === line.model && p.provider === line.provider);
  const requiredRank = line.quality === "must stay frontier" ? 3 : line.quality === "good enough is fine" ? Math.min(2, current ? tierRank(current.tier) : 2) : 1;
  return prices.filter(p => p.tasks.includes(line.taskType) && tierRank(p.tier) >= requiredRank)
    .sort((a,b)=>baseCost(line,a)-baseCost(line,b));
}
export function calculateLine(line: WorkloadLine, prices: ModelPrice[] = PRICING): LineResult {
  const current = prices.find(p => p.provider === line.provider && p.model === line.model);
  if (!current) throw new Error(`Pricing not found for ${line.provider} / ${line.model}`);
  const currentCost = baseCost(line,current);
  const options = candidates(line,prices);
  const recommended = options.find(p=>p.model!==line.model) ?? current;
  // Ordered, non-overlapping optimization: downgrade first, then cache and batch
  // on the selected model, then route only the remaining eligible simple traffic.
  const afterDowngrade = baseCost(line,recommended);
  const downgradeSavings = Math.max(0,currentCost-afterDowngrade);
  const cacheShare = line.repeatedInputShare;
  const cacheRate = recommended.cacheReadPerMillion;
  const cacheSavings = cacheRate === undefined ? 0 :
    (line.requestsPerMonth*line.inputTokens*cacheShare/1_000_000) *
    Math.max(0,recommended.inputPerMillion-cacheRate);
  const afterCache = Math.max(0,afterDowngrade-cacheSavings);
  const batchDiscount = recommended.batchDiscount ?? 0;
  const batchSavings = Math.max(0,afterCache*line.batchEligibleShare*batchDiscount);
  const afterBatch = Math.max(0,afterCache-batchSavings);
  // Conservative routing assumption: only classification/extraction and summarisation,
  // and only 20% of traffic; 80% stays on the chosen model.
  const routingSavings = ["classification/extraction","summarisation"].includes(line.taskType)
    ? afterBatch * 0.20 * 0.35 : 0;
  const afterRouting = Math.max(0,afterBatch-routingSavings);
  // Meterline committed capacity is an assignment assumption, not a published offer.
  const committedSavings = afterRouting * 0.20;
  const optimizedCost = Math.max(0,afterRouting-committedSavings);
  const levers = [
    {name:"Model downgrade",savings:money(downgradeSavings),explanation:`Selected ${recommended.model} based on the requested quality tier and task support.`},
    {name:"Prompt caching",savings:money(cacheSavings),explanation:`Applied only to ${Math.round(cacheShare*100)}% repeated input on the selected model.`},
    {name:"Batch pricing",savings:money(batchSavings),explanation:`Applied the listed batch discount to ${Math.round(line.batchEligibleShare*100)}% eligible traffic.`},
    {name:"Routing",savings:money(routingSavings),explanation:"Assumed 20% of classification/summarisation traffic can use a cheaper model; 80% stays on the selected model."},
    {name:"Committed capacity",savings:money(committedSavings),explanation:"Assignment assumption: flat 20% discount on the remaining eligible spend."}
  ];
  return { line, currentCost:money(currentCost), optimizedCost:money(optimizedCost), recommendedModel:recommended.model,
    recommendationReason:`${recommended.tier} tier model supporting ${line.taskType}; quality requirement: ${line.quality}.`,
    alternatives:options.slice(0,3), levers };
}
export function calculateReport(lines: WorkloadLine[], prices: ModelPrice[] = PRICING): CostReport {
  const results = lines.map(l=>calculateLine(l,prices));
  const currentMonthly = results.reduce((s,r)=>s+r.currentCost,0);
  const optimizedMonthly = results.reduce((s,r)=>s+r.optimizedCost,0);
  const monthlySavings = Math.max(0,currentMonthly-optimizedMonthly);
  return {lines:results,currentMonthly:money(currentMonthly),optimizedMonthly:money(optimizedMonthly),
    monthlySavings:money(monthlySavings),annualSavings:money(monthlySavings*12),
    savingsPercent:currentMonthly ? money(monthlySavings/currentMonthly*100) : 0};
}
