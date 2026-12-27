# NEXUS

An offline investigation workspace prototype for Tamil Nadu Police Hackathon 2026, PS1. It uses one fictional case to show how an officer can compare calls with transactions, inspect source rows and prepare a report for review.

## Run the demo

Download [NEXUS.html](NEXUS.html) using GitHub’s **Download raw file** button and open it locally in Chrome. No installation, login or network connection is required.

1. Enter the demo, open **CASE-001** and load both synthetic samples.
2. Find the ₹5 lakh credit at 10:10. The ±10 minute window includes calls at 10:00 and 10:15. Switch to ±5 minutes to see only the 10:15 call.
3. Open **Assistant**, choose a sample question and inspect the citation for row 19 of Calls.xlsx.
4. Add a finding to the report, review its sources and try print preview.

![NEXUS case overview with the simulated assistant](docs/screenshots/assistant.png)

The assistant uses scripted responses. File selection is simulated and data lives in memory. Authentication, real evidence import, a local model and persistent storage are outside this prototype. Use synthetic data only. Timing alone cannot establish ownership or involvement.

## Develop and test

Use Node.js 22.13+ or a recent Node.js LTS release, npm and Google Chrome.

```sh
cd frontend
npm ci
npm run dev
```

Run `npm run check` from `frontend` to test the calculations, type-check the React application, rebuild the standalone HTML and exercise the offline demo in Chrome at 1280 × 800 and 1440 × 900. The browser checks refresh the screenshots in `docs/screenshots`.
