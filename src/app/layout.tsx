import type { Metadata } from "next";
import "./globals.css";
export const metadata: Metadata = {
  title:"Meterline — LLM Cost Optimizer",
  description:"Estimate your LLM API spend and discover deterministic optimization opportunities.",
  openGraph:{title:"Meterline — LLM Cost Optimizer",description:"Find potential savings across your LLM workloads.",type:"website"}
};
export default function RootLayout({children}:{children:React.ReactNode}) {
  return <html lang="en"><body>{children}</body></html>;
}
