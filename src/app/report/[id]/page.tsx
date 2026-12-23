import { getSupabaseAdmin } from "@/lib/supabase";
import { notFound } from "next/navigation";
import { usd } from "@/lib/format";
export default async function PublicReport({params}:{params:{id:string}}){
 const db=getSupabaseAdmin(); if(!db)notFound();
 const {data,error}=await db!.from("reports").select("workload_data,created_at").eq("id",params.id).single();
 if(error||!data)notFound();
 const r=data.workload_data;
 return <main className="container" style={{padding:"50px 0"}}><a href="/" style={{color:"#087f70",fontWeight:900}}>meterline.</a><h1>LLM optimization report</h1><p className="muted">Shared report · {new Date(data.created_at).toLocaleDateString()}</p><div className="panel" style={{padding:22,display:"flex",gap:20,flexWrap:"wrap"}}><div>Current monthly spend<h2>{usd(r.currentMonthly)}</h2></div><div>Optimized monthly spend<h2>{usd(r.optimizedMonthly)}</h2></div><div>Monthly savings<h2 style={{color:"#087f70"}}>{usd(r.monthlySavings)}</h2></div><div>Annual savings<h2>{usd(r.annualSavings)}</h2></div></div>{r.lines.map((l:any)=><div className="panel" key={l.line.id} style={{padding:18,marginTop:15}}><b>{l.line.name}</b><p>{l.line.provider} · {l.line.model} → {l.recommendedModel}</p><p>{usd(l.currentCost)} → {usd(l.optimizedCost)}</p></div>)}</main>;
}
