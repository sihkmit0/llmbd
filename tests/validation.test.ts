import {describe,it,expect} from "vitest";
import {intakeSchema} from "../src/lib/validation";
const valid={workloads:[{name:"Support",provider:"OpenAI",model:"gpt-4o",requestsPerMonth:1000,inputTokens:500,outputTokens:200,taskType:"chat",quality:"good enough is fine",repeatedInputShare:.3,batchEligibleShare:.2}]};
describe("AI output schema",()=>{
 it("accepts valid structured workload",()=>expect(intakeSchema.safeParse(valid).success).toBe(true));
 it("rejects invalid share values",()=>expect(intakeSchema.safeParse({...valid,workloads:[{...valid.workloads[0],repeatedInputShare:1.4}]}).success).toBe(false));
 it("rejects unsupported task types",()=>expect(intakeSchema.safeParse({...valid,workloads:[{...valid.workloads[0],taskType:"magic"}]}).success).toBe(false));
});
