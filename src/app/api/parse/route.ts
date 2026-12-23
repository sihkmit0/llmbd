import OpenAI from "openai";
import { NextResponse } from "next/server";
import { intakeSchema } from "@/lib/validation";
import { PRICING } from "@/lib/pricing";
import { clientIp, rateLimit } from "@/lib/rate-limit";
export const runtime="nodejs";
export async function POST(req:Request){
 const ip=clientIp(req); if(!rateLimit(`parse:${ip}`,5,60_000))return NextResponse.json({error:"Too many requests. Try again shortly."},{status:429});
 try{
  const body=await req.json(); const description=String(body.description||"").slice(0,5000);
  if(!description.trim())return NextResponse.json({error:"Description is required."},{status:400});
  if(process.env.OPENAI_API_KEY){
   const openai=new OpenAI({apiKey:process.env.OPENAI_API_KEY});
   const completion=await openai.chat.completions.create({model:process.env.OPENAI_MODEL||"gpt-4o-mini",temperature:0,response_format:{type:"json_object"},messages:[
    {role:"system",content:`Extract LLM workloads. Return only JSON: {"workloads":[{"name":"...","provider":"...","model":"...","requestsPerMonth":1,"inputTokens":1,"outputTokens":1,"taskType":"chat","quality":"good enough is fine","repeatedInputShare":0.2,"batchEligibleShare":0.1}]}. Use providers/models from this catalog where possible: ${PRICING.map(p=>`${p.provider}:${p.model}`).join("; ")}. All shares must be decimals 0..1. Do not invent precise token counts: use conservative estimates and default missing request count to 1000, input tokens 1000, output tokens 300; user must review. Supported taskType: chat, classification/extraction, summarisation, code generation, RAG/Q&A, agentic/multi-step. Supported quality: must stay frontier, good enough is fine, cheapest that works.`},
    {role:"user",content:description}
   ]});
   const parsed=JSON.parse(completion.choices[0]?.message.content||"{}");
   const checked=intakeSchema.safeParse(parsed);
   if(!checked.success)return NextResponse.json({error:"AI returned invalid workload data. Please use the manual form."},{status:422});
   return NextResponse.json(checked.data);
  }
  // Explicitly marked heuristic fallback; never silently claims this is AI.
  const lower=description.toLowerCase();
  const provider=lower.includes("anthropic")||lower.includes("claude")?"Anthropic":lower.includes("gemini")||lower.includes("google")?"Google":lower.includes("deepseek")?"DeepSeek":lower.includes("mistral")?"Mistral":lower.includes("llama")||lower.includes("groq")?"Groq":"OpenAI";
  const model=PRICING.find(p=>p.provider===provider && (description.toLowerCase().includes(p.model.toLowerCase())||p.tier==="mid"))?.model||PRICING.find(p=>p.provider===provider)!.model;
  const nums=[...description.matchAll(/\b\d[\d,]*\b/g)].map(m=>Number(m[0].replace(/,/g,"")));
  const data={workloads:[{name:"Imported workload",provider,model,requestsPerMonth:nums[0]||1000,inputTokens:nums[1]||1000,outputTokens:nums[2]||300,taskType:"chat",quality:"good enough is fine",repeatedInputShare:.2,batchEligibleShare:.1}]};
  return NextResponse.json({...data,fallback:true});
 }catch{return NextResponse.json({error:"Could not parse intake. Use the manual form."},{status:500});}
}
