import { ModelPrice } from "@/types/workload";

/**
 * Starter reference catalog. Prices are USD per 1M tokens.
 * IMPORTANT: verify every value against the linked official pricing page
 * on the day you submit. The assignment explicitly spot-checks prices.
 * This small starter catalog is deliberately editable and must not be
 * represented as a complete live pricing feed.
 */
export const PRICING: ModelPrice[] = [
  { provider:"OpenAI", model:"gpt-4o", tier:"frontier", inputPerMillion:2.5, outputPerMillion:10, cacheReadPerMillion:1.25, batchDiscount:.5, tasks:["chat","code generation","RAG/Q&A","agentic/multi-step"], source:"https://openai.com/api/pricing/", checked:"VERIFY BEFORE SUBMISSION" },
  { provider:"OpenAI", model:"gpt-4o-mini", tier:"small", inputPerMillion:.15, outputPerMillion:.6, cacheReadPerMillion:.075, batchDiscount:.5, tasks:["chat","classification/extraction","summarisation","RAG/Q&A"], source:"https://openai.com/api/pricing/", checked:"VERIFY BEFORE SUBMISSION" },
  { provider:"OpenAI", model:"o1", tier:"frontier", inputPerMillion:15, outputPerMillion:60, batchDiscount:.5, tasks:["code generation","agentic/multi-step"], source:"https://openai.com/api/pricing/", checked:"VERIFY BEFORE SUBMISSION" },
  { provider:"Anthropic", model:"claude-3-5-sonnet-latest", tier:"frontier", inputPerMillion:3, outputPerMillion:15, cacheReadPerMillion:.3, cacheWritePerMillion:3.75, batchDiscount:.5, tasks:["chat","code generation","RAG/Q&A","agentic/multi-step"], source:"https://www.anthropic.com/pricing#api", checked:"VERIFY BEFORE SUBMISSION" },
  { provider:"Anthropic", model:"claude-3-5-haiku-latest", tier:"small", inputPerMillion:.8, outputPerMillion:4, cacheReadPerMillion:.08, cacheWritePerMillion:1, batchDiscount:.5, tasks:["chat","classification/extraction","summarisation"], source:"https://www.anthropic.com/pricing#api", checked:"VERIFY BEFORE SUBMISSION" },
  { provider:"Google", model:"gemini-1.5-pro", tier:"frontier", inputPerMillion:1.25, outputPerMillion:5, batchDiscount:.5, tasks:["chat","code generation","RAG/Q&A","agentic/multi-step"], source:"https://ai.google.dev/gemini-api/docs/pricing", checked:"VERIFY BEFORE SUBMISSION" },
  { provider:"Google", model:"gemini-1.5-flash", tier:"small", inputPerMillion:.075, outputPerMillion:.3, batchDiscount:.5, tasks:["chat","classification/extraction","summarisation","RAG/Q&A"], source:"https://ai.google.dev/gemini-api/docs/pricing", checked:"VERIFY BEFORE SUBMISSION" },
  { provider:"Mistral", model:"mistral-large-latest", tier:"frontier", inputPerMillion:2, outputPerMillion:6, tasks:["chat","code generation","RAG/Q&A"], source:"https://mistral.ai/technology/#pricing", checked:"VERIFY BEFORE SUBMISSION" },
  { provider:"Mistral", model:"mistral-small-latest", tier:"small", inputPerMillion:.2, outputPerMillion:.6, tasks:["chat","classification/extraction","summarisation"], source:"https://mistral.ai/technology/#pricing", checked:"VERIFY BEFORE SUBMISSION" },
  { provider:"DeepSeek", model:"deepseek-chat", tier:"mid", inputPerMillion:.27, outputPerMillion:1.1, cacheReadPerMillion:.07, tasks:["chat","classification/extraction","summarisation","RAG/Q&A"], source:"https://api-docs.deepseek.com/quick_start/pricing", checked:"VERIFY BEFORE SUBMISSION" },
  { provider:"DeepSeek", model:"deepseek-reasoner", tier:"frontier", inputPerMillion:.55, outputPerMillion:2.19, tasks:["code generation","agentic/multi-step"], source:"https://api-docs.deepseek.com/quick_start/pricing", checked:"VERIFY BEFORE SUBMISSION" },
  { provider:"Groq", model:"llama-3.3-70b-versatile", tier:"mid", inputPerMillion:.59, outputPerMillion:.79, tasks:["chat","classification/extraction","summarisation","RAG/Q&A"], source:"https://groq.com/pricing/", checked:"VERIFY BEFORE SUBMISSION" },
  { provider:"Groq", model:"llama-3.1-8b-instant", tier:"small", inputPerMillion:.05, outputPerMillion:.08, tasks:["classification/extraction","summarisation","chat"], source:"https://groq.com/pricing/", checked:"VERIFY BEFORE SUBMISSION" }
];
export const PROVIDERS = ["OpenAI","Anthropic","Google","Mistral","DeepSeek","Groq"];
