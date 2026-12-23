import { NextResponse } from "next/server";
import { getSupabaseAdmin } from "@/lib/supabase";
import { clientIp, rateLimit } from "@/lib/rate-limit";
export async function POST(req:Request){
 if(!rateLimit(`reports:${clientIp(req)}`,10,60_000))return NextResponse.json({error:"Rate limit exceeded."},{status:429});
 try{
  const {report}=await req.json(); if(!report||!Array.isArray(report.lines))return NextResponse.json({error:"Invalid report."},{status:400});
  const db=getSupabaseAdmin(); if(!db)return NextResponse.json({url:null,localOnly:true});
  const {data,error}=await db.from("reports").insert({workload_data:report,savings:report.monthlySavings}).select("id").single();
  if(error)throw error;
  return NextResponse.json({url:`/report/${data.id}`});
 }catch{return NextResponse.json({error:"Unable to save report."},{status:500});}
}
