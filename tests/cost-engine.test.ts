import { describe,it,expect } from "vitest";
import { baseCost,calculateLine,calculateReport } from "../src/lib/cost-engine";
import { PRICING } from "../src/lib/pricing";
import { WorkloadLine } from "../src/types/workload";
const line:WorkloadLine={id:"1",name:"test",provider:"OpenAI",model:"gpt-4o",requestsPerMonth:1000,inputTokens:1000,outputTokens:500,taskType:"chat",quality:"good enough is fine",repeatedInputShare:0,batchEligibleShare:0};
describe("cost engine",()=>{
 it("calculates input and output token cost",()=>expect(baseCost(line,PRICING.find(p=>p.model==="gpt-4o")!)).toBe(7.5));
 it("returns a non-negative optimized cost",()=>expect(calculateLine(line).optimizedCost).toBeGreaterThanOrEqual(0));
 it("returns current monthly total",()=>expect(calculateReport([line]).currentMonthly).toBe(7.5));
 it("computes annual savings as twelve months",()=>{const r=calculateReport([line]);expect(r.annualSavings).toBeCloseTo(r.monthlySavings*12);});
 it("selects a task-compatible recommendation",()=>{const r=calculateLine(line);expect(r.alternatives.every(x=>x.tasks.includes("chat"))).toBe(true);});
 it("does not apply cache savings when repeated input is zero",()=>{const r=calculateLine(line);expect(r.levers.find(x=>x.name==="Prompt caching")?.savings).toBe(0);});
 it("does not double count: each lever is applied to a declining remaining balance",()=>{const r=calculateLine({...line,repeatedInputShare:.5,batchEligibleShare:.5});const total=r.levers.reduce((s,x)=>s+x.savings,0);expect(total).toBeLessThanOrEqual(r.currentCost+1e-8);});
 it("does not apply routing to a chat workload",()=>{const r=calculateLine(line);expect(r.levers.find(x=>x.name==="Routing")?.savings).toBe(0);});
});
