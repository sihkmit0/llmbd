"use client";
import { useEffect, useMemo, useState } from "react";
import { Plus, Trash2, Sparkles, Calculator, ArrowRight, ShieldCheck } from "lucide-react";
import { PRICING, PROVIDERS } from "@/lib/pricing";
import { calculateReport } from "@/lib/cost-engine";
import { usd, uid } from "@/lib/format";
import { WorkloadLine, TaskType, QualityRequirement, CostReport } from "@/types/workload";
import { SavingsChart } from "./SavingsChart";

const tasks:TaskType[]=["chat","classification/extraction","summarisation","code generation","RAG/Q&A","agentic/multi-step"];
const qualities:QualityRequirement[]=["must stay frontier","good enough is fine","cheapest that works"];
const blank=():WorkloadLine=>({id:uid(),name:"Customer support",provider:"OpenAI",model:"gpt-4o",requestsPerMonth:100000,inputTokens:2000,outputTokens:500,taskType:"chat",quality:"good enough is fine",repeatedInputShare:.4,batchEligibleShare:.2});
export function WorkloadApp(){
 const [lines,setLines]=useState<WorkloadLine[]>([blank()]);
 const [description,setDescription]=useState("");
 const [message,setMessage]=useState("");
 const [busy,setBusy]=useState(false);
 const [report,setReport]=useState<CostReport|null>(null);
 useEffect(()=>{const saved=localStorage.getItem("meterline-workloads");if(saved){try{setLines(JSON.parse(saved));}catch{}}},[]);
 useEffect(()=>{localStorage.setItem("meterline-workloads",JSON.stringify(lines));},[lines]);
 const update=(id:string,patch:Partial<WorkloadLine>)=>setLines(old=>old.map(x=>x.id===id?{...x,...patch}:x));
 const modelOptions=(provider:string)=>PRICING.filter(p=>p.provider===provider);
 async function parse(){
   if(!description.trim()){setMessage("Describe your workload first.");return;}
   setBusy(true);setMessage("");
   try{
     const r=await fetch("/api/parse",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({description})});
     const data=await r.json();
     if(!r.ok) throw new Error(data.error||"AI intake unavailable");
     const parsed=(data.workloads||[]).map((x:any)=>({...x,id:uid()}));
     setLines(parsed);setMessage(data.fallback?"Demo parser used; please review every inferred value.":"AI extracted workload. Review inferred values before calculating.");
   }catch(e){setMessage(e instanceof Error?e.message:"Could not parse. Use the manual form.");}
   finally{setBusy(false);}
 }
 function calculate(){
   try{setReport(calculateReport(lines));setMessage("Calculation complete. Review the assumptions and pricing sources.");}
   catch(e){setMessage(e instanceof Error?e.message:"Calculation failed.");}
 }
 async function saveReport(){
   if(!report)return;
   try{
     const r=await fetch("/api/reports",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({report})});
     const d=await r.json(); if(!r.ok)throw new Error(d.error);
     if(d.url) await navigator.clipboard.writeText(location.origin+d.url);
     setMessage(d.url?`Public report link copied: ${location.origin}${d.url}`:"Report saved locally only. Configure Supabase for public URLs.");
   }catch(e){setMessage(e instanceof Error?e.message:"Could not save report.");}
 }
 return <main className="container" style={{padding:"34px 0 70px"}}>
  <header style={{display:"flex",justifyContent:"space-between",alignItems:"center",marginBottom:34}}>
   <a href="/" style={{fontWeight:900,fontSize:22,color:"#087f70"}}>meterline<span style={{color:"#10232b"}}>.</span></a>
   <span className="muted" style={{fontSize:13}}>LLM COST OPTIMIZER</span>
  </header>
  <div style={{maxWidth:760,marginBottom:28}}>
   <div style={{color:"#087f70",fontWeight:800,fontSize:13,letterSpacing:1}}>WORKLOAD ANALYSIS</div>
   <h1 style={{fontSize:"clamp(32px,5vw,48px)",lineHeight:1.05,letterSpacing:-2,margin:"12px 0"}}>Find the waste in your AI bill.</h1>
   <p className="muted" style={{fontSize:17,lineHeight:1.6}}>Describe your LLM workload or enter the numbers manually. We calculate potential savings using a transparent, deterministic model.</p>
  </div>
  <section className="panel" style={{padding:22,marginBottom:20}}>
   <h2 style={{marginTop:0}}>Describe your workload <span className="muted" style={{fontSize:13,fontWeight:400}}>— optional AI-assisted intake</span></h2>
   <textarea className="field" rows={4} value={description} onChange={e=>setDescription(e.target.value)} placeholder="We run a support bot on GPT-4o, around 100,000 requests each month, with 2,000 input tokens and 500 output tokens per request..."/>
   <div style={{display:"flex",gap:12,alignItems:"center",marginTop:12,flexWrap:"wrap"}}>
    <button className="btn" onClick={parse} disabled={busy}><Sparkles size={16}/>{busy?"Extracting...":"Extract workload"}</button>
    <span className="muted" style={{fontSize:12}}>AI extraction is optional; manual entry works without an API key.</span>
   </div>
  </section>
  <section className="panel" style={{padding:22}}>
   <div style={{display:"flex",justifyContent:"space-between",alignItems:"center",gap:12,flexWrap:"wrap"}}>
    <div><h2 style={{margin:"0 0 5px"}}>Workload lines</h2><span className="muted" style={{fontSize:13}}>Add one line for each distinct workload.</span></div>
    <button className="btn btn-secondary" onClick={()=>setLines([...lines,blank()])}><Plus size={16}/> Add workload</button>
   </div>
   <div style={{display:"grid",gap:18,marginTop:20}}>
    {lines.map((line,index)=><div key={line.id} style={{border:"1px solid #e2ece8",borderRadius:15,padding:16}}>
     <div style={{display:"flex",justifyContent:"space-between",alignItems:"center",marginBottom:14}}>
      <strong>Workload {index+1}</strong><button onClick={()=>setLines(lines.filter(x=>x.id!==line.id))} aria-label="Remove workload" style={{border:0,background:"transparent",color:"#a34b4b",cursor:"pointer"}}><Trash2 size={17}/></button>
     </div>
     <div style={{display:"grid",gridTemplateColumns:"repeat(auto-fit,minmax(190px,1fr))",gap:13}}>
      <Field label="Workload name"><input className="field" value={line.name} onChange={e=>update(line.id,{name:e.target.value})}/></Field>
      <Field label="Provider"><select className="field" value={line.provider} onChange={e=>{const p=e.target.value;update(line.id,{provider:p,model:modelOptions(p)[0]?.model||""});}}>{PROVIDERS.map(p=><option key={p}>{p}</option>)}</select></Field>
      <Field label="Current model"><select className="field" value={line.model} onChange={e=>update(line.id,{model:e.target.value})}>{modelOptions(line.provider).map(p=><option key={p.model}>{p.model}</option>)}</select></Field>
      <Field label="Requests per month"><input className="field" type="number" min="1" value={line.requestsPerMonth} onChange={e=>update(line.id,{requestsPerMonth:Number(e.target.value)})}/></Field>
      <Field label="Input tokens / request"><input className="field" type="number" min="0" value={line.inputTokens} onChange={e=>update(line.id,{inputTokens:Number(e.target.value)})}/></Field>
      <Field label="Output tokens / request"><input className="field" type="number" min="0" value={line.outputTokens} onChange={e=>update(line.id,{outputTokens:Number(e.target.value)})}/></Field>
      <Field label="Task type"><select className="field" value={line.taskType} onChange={e=>update(line.id,{taskType:e.target.value as TaskType})}>{tasks.map(t=><option key={t}>{t}</option>)}</select></Field>
      <Field label="Quality requirement"><select className="field" value={line.quality} onChange={e=>update(line.id,{quality:e.target.value as QualityRequirement})}>{qualities.map(q=><option key={q}>{q}</option>)}</select></Field>
      <Field label={`Repeated input: ${Math.round(line.repeatedInputShare*100)}%`}><input className="field" type="range" min="0" max="100" value={line.repeatedInputShare*100} onChange={e=>update(line.id,{repeatedInputShare:Number(e.target.value)/100})}/></Field>
      <Field label={`Batch eligible: ${Math.round(line.batchEligibleShare*100)}%`}><input className="field" type="range" min="0" max="100" value={line.batchEligibleShare*100} onChange={e=>update(line.id,{batchEligibleShare:Number(e.target.value)/100})}/></Field>
     </div>
    </div>)}
   </div>
   <div style={{display:"flex",justifyContent:"space-between",alignItems:"center",gap:12,flexWrap:"wrap",marginTop:20}}>
    <span className="muted" style={{fontSize:12}}>Values are saved in this browser when you edit the form.</span>
    <button className="btn" onClick={calculate}><Calculator size={16}/> Calculate savings <ArrowRight size={16}/></button>
   </div>
   {message&&<p role="status" style={{background:"#eef8f5",padding:12,borderRadius:10,color:"#176d60"}}>{message}</p>}
  </section>
  {report&&<Results report={report} onSave={saveReport}/>}
  <p className="muted" style={{fontSize:11,marginTop:22,lineHeight:1.5}}><ShieldCheck size={13} style={{display:"inline",verticalAlign:"middle"}}/> Estimates only. Verify provider prices, model capabilities, cache eligibility, batch terms and quality with your own workload before making production decisions.</p>
 </main>
}
function Field({label,children}:{label:string;children:React.ReactNode}){return <label><span className="label">{label}</span>{children}</label>}
function Results({report,onSave}:{report:CostReport;onSave:()=>void}){
 return <section className="panel" style={{padding:22,marginTop:22}}>
  <div style={{display:"flex",justifyContent:"space-between",gap:12,alignItems:"center",flexWrap:"wrap"}}>
   <div><div style={{fontSize:12,color:"#087f70",fontWeight:800}}>YOUR OPTIMIZATION REPORT</div><h2 style={{margin:"6px 0"}}>Potential savings</h2></div>
   <button className="btn btn-secondary" onClick={onSave}>Save & share report</button>
  </div>
  <div style={{display:"grid",gridTemplateColumns:"repeat(auto-fit,minmax(170px,1fr))",gap:12,marginTop:18}}>
   <Metric label="Current monthly spend" value={usd(report.currentMonthly)}/>
   <Metric label="Optimized monthly spend" value={usd(report.optimizedMonthly)}/>
   <Metric label="Monthly savings" value={usd(report.monthlySavings)} accent/>
   <Metric label="Annual savings" value={usd(report.annualSavings)} accent/>
  </div>
  <SavingsChart report={report}/>
  <h3>Workload recommendations</h3>
  {report.lines.map((r,i)=><div key={r.line.id} style={{borderTop:"1px solid #e7eeeb",padding:"15px 0"}}>
   <strong>{r.line.name}</strong><p className="muted" style={{fontSize:13,margin:"5px 0"}}>{r.line.provider} / {r.line.model} → <b style={{color:"#087f70"}}>{r.recommendedModel}</b></p>
   <p style={{fontSize:13}}>{r.recommendationReason}</p>
   <div style={{display:"flex",gap:20,flexWrap:"wrap",fontSize:13}}><span>Current: <b>{usd(r.currentCost)}</b></span><span>Optimized: <b>{usd(r.optimizedCost)}</b></span><span>Saved: <b>{usd(Math.max(0,r.currentCost-r.optimizedCost))}</b></span></div>
   <h4 style={{marginBottom:6}}>Top model options</h4>
   <div style={{overflowX:"auto"}}><table style={{width:"100%",fontSize:12,textAlign:"left",borderCollapse:"collapse"}}><thead><tr><th>Model</th><th>Tier</th><th>Est. base cost</th><th>Trade-off</th></tr></thead><tbody>{r.alternatives.map(m=><tr key={m.model}><td style={{padding:"7px 4px"}}>{m.model}</td><td>{m.tier}</td><td>{usd(r.line.requestsPerMonth*r.line.inputTokens/1e6*m.inputPerMillion+r.line.requestsPerMonth*r.line.outputTokens/1e6*m.outputPerMillion)}</td><td>{m.model===r.recommendedModel?"Lowest-cost eligible option":"Alternative eligible option"}</td></tr>)}</tbody></table></div>
   <ul style={{fontSize:12,color:"#53686d"}}>{r.levers.map(l=><li key={l.name}>{l.name}: {usd(l.savings)} — {l.explanation}</li>)}</ul>
  </div>)}
  {report.monthlySavings>1000?<p style={{background:"#e9f7f2",padding:14,borderRadius:12}}>Your estimated savings exceed $1,000/month. Meterline committed capacity may help capture additional savings. Contact Meterline to validate eligibility.</p>:report.monthlySavings<50?<p style={{background:"#f2f6f5",padding:14,borderRadius:12}}>Your current setup appears relatively efficient. Avoid changing models for tiny estimated savings; consider monitoring price changes instead.</p>:null}
 </section>
}
function Metric({label,value,accent}:{label:string;value:string;accent?:boolean}){return <div style={{background:accent?"#e9f7f2":"#f5f8f7",padding:16,borderRadius:13}}><div className="muted" style={{fontSize:12}}>{label}</div><div style={{fontSize:24,fontWeight:850,color:accent?"#087f70":"#10232b",marginTop:8}}>{value}</div></div>}
