# Execute the project

## 1. Install prerequisites
- Node.js 20 LTS or newer
- Git
- VS Code (recommended)

Check:
```bash
node -v
npm -v
git --version
```

## 2. Extract and open
Unzip `meterline-llm-cost-optimizer.zip`.
Open the extracted folder in VS Code, then open Terminal → New Terminal.

## 3. Install dependencies
```bash
npm install
```

## 4. Configure environment
Copy `.env.example` to `.env.local`.
Windows PowerShell:
```powershell
Copy-Item .env.example .env.local
```
macOS/Linux:
```bash
cp .env.example .env.local
```
The calculator works without keys. Add `OPENAI_API_KEY` to enable AI parsing. Do not paste secrets into GitHub.

## 5. Run locally
```bash
npm run dev
```
Visit http://localhost:3000 and click “Calculate my savings”.

## 6. Run checks
```bash
npm test
npm run typecheck
npm run build
```

## 7. Optional Supabase setup
1. Create a Supabase project.
2. Open SQL Editor and run `supabase/schema.sql`.
3. Copy project URL and service role key into `.env.local`.
4. Keep the service role key server-only.
5. Restart the dev server.
6. Calculate a report and click “Save & share report”.

## 8. Optional email setup
Configure a Resend API key and a verified sender in `.env.local`. The starter lead API is available at `/api/leads`; a lead capture UI and report-id handoff still need to be added before final submission.

## 9. Push to GitHub
```bash
git init
git add .
git commit -m "chore: initialize meterline cost optimizer"
git branch -M main
git remote add origin https://github.com/YOUR_USERNAME/meterline-llm-cost-optimizer.git
git push -u origin main
```
Make real, meaningful commits as you work on separate days. Do not backdate commits.

## 10. Deploy to Vercel
1. Push to GitHub.
2. Import the repository at https://vercel.com/new.
3. Add environment variables under Project Settings.
4. Deploy and test the public URL.
5. Run Lighthouse against the deployed site.

## Before submitting
This is a runnable starter implementation, not a fully verified assignment submission. Complete the model catalog, verify all current prices, substantiate model tiers with benchmarks, implement a true $5/day spend ledger and shared rate limiter, add lead capture UI, collect three genuine customer interviews, add screenshots/video, and replace documentation placeholders with your actual work.
