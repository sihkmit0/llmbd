import { ImageResponse } from "next/og";
export const runtime="edge";
export async function GET(req:Request){
 const {searchParams}=new URL(req.url);const savings=searchParams.get("savings")||"your AI spend";
 return new ImageResponse(<div style={{height:"100%",width:"100%",display:"flex",flexDirection:"column",justifyContent:"center",padding:70,background:"#10232b",color:"white"}}><div style={{fontSize:34,color:"#6ee7c8"}}>meterline.</div><div style={{fontSize:64,fontWeight:800,marginTop:35}}>Find the waste in your AI bill.</div><div style={{fontSize:34,marginTop:30}}>Potential monthly savings: {savings}</div></div>,{width:1200,height:630});
}
