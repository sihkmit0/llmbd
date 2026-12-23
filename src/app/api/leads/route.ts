import { NextResponse } from "next/server";
import { getSupabaseAdmin } from "@/lib/supabase";
import { Resend } from "resend";
import { z } from "zod";
import { clientIp,rateLimit } from "@/lib/rate-limit";
const schema=z.object({email:z.string().email(),companyName:z.string().max(120).optional(),role:z.string().max(100).optional(),spendBand:z.string().max(50).optional(),reportId:z.string().uuid().optional()});
export async function POST(req:Request){
 if(!rateLimit(`lead:${clientIp(req)}`,4,60_000))return NextResponse.json({error:"Too many requests."},{status:429});
 try{
  const parsed=schema.safeParse(await req.json());if(!parsed.success)return NextResponse.json({error:"Enter a valid email."},{status:400});
  const db=getSupabaseAdmin();if(!db)return NextResponse.json({error:"Lead storage is not configured."},{status:503});
  const {error}=await db.from("leads").insert({email:parsed.data.email,company_name:parsed.data.companyName,role:parsed.data.role,spend_band:parsed.data.spendBand,report_id:parsed.data.reportId});
  if(error)throw error;
  if(process.env.RESEND_API_KEY){const resend=new Resend(process.env.RESEND_API_KEY);await resend.emails.send({from:process.env.RESEND_FROM_EMAIL||"Meterline <onboarding@resend.dev>",to:parsed.data.email,subject:"Your Meterline LLM cost report",html:"<p>Thanks for trying Meterline. Your report details were submitted successfully.</p>"});}
  return NextResponse.json({ok:true});
 }catch{return NextResponse.json({error:"Could not save lead."},{status:500});}
}
