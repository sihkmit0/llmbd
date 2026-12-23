"use client";
import { Bar,BarChart,CartesianGrid,ResponsiveContainer,Tooltip,XAxis,YAxis } from "recharts";
import { CostReport } from "@/types/workload";
export function SavingsChart({report}:{report:CostReport}){
 const totals=new Map<string,number>();
 report.lines.forEach(l=>l.levers.forEach(v=>totals.set(v.name,(totals.get(v.name)||0)+v.savings)));
 const data=[...totals].map(([lever,savings])=>({lever,savings:Number(savings.toFixed(2))}));
 return <div style={{height:260,margin:"22px 0"}}><h3>Estimated savings by lever</h3><ResponsiveContainer width="100%" height="100%"><BarChart data={data} margin={{top:10,right:15,left:5,bottom:35}}><CartesianGrid strokeDasharray="3 3" stroke="#e6eeeb"/><XAxis dataKey="lever" angle={-18} textAnchor="end" interval={0} tick={{fontSize:10}}/><YAxis tick={{fontSize:11}}/><Tooltip formatter={(v)=>`$${Number(v).toFixed(2)}`}/><Bar dataKey="savings" fill="#0f9d8a" radius={[5,5,0,0]}/></BarChart></ResponsiveContainer></div>
}
