<p align="center">
  <picture>
    <source media="(prefers-color-scheme: dark)" srcset="docs/brand/NEXUS-Cover.png">
    <img src="docs/brand/NEXUS-Light.png" alt="NEXUS" width="320">
  </picture>
</p>

<h1 align="center">Offline investigation workspace</h1>

<p align="center">
  Tamil Nadu Police Hackathon 2026 · PS1 · AI Investigation Chat &amp; CoWork System<br>
  <strong>Team NEXUS · MIT Chennai</strong>
</p>

**Which calls happened within ten minutes of a ₹5 lakh deposit?** NEXUS puts a call log and a bank statement on one timeline. An officer can narrow the search, open the rows behind a finding and decide what belongs in a report.

**[Try NEXUS in your browser](https://ssidmay7-ai.github.io/Nexus/)** · [Download the offline demo](https://github.com/ssidmay7-ai/Nexus/raw/refs/heads/main/NEXUS.html) · [View the timeline](docs/screenshots/timeline.png) · [See the network graph](docs/screenshots/network.png)

Open the live demo and select **Enter demo as officer**. No download or sign-in is needed. For offline use, download `NEXUS.html` and open it in Chrome. If GitHub shows code, open [NEXUS.html](NEXUS.html) and select **Download raw file**.

![NEXUS showing the call timeline and a sample answer with links to the source rows](docs/screenshots/assistant.png)

## Try Case 001

1. Select **Enter demo as officer** and open **CASE-001**. Keep both sample files selected and click **Load selected samples**.
2. Find the **10:10** deposit in the timeline. Switch between **±10 min** and **±5 min** to see which calls match.
3. Open **Assistant** and choose the first sample question. Click **Calls.xlsx · 19** to [check the 10:15 call](docs/screenshots/source.png). Press **Esc** to return to the answer.
4. Choose **Add to report** on a finding you've checked. Open **Report** to review the sources, add remarks and preview the printed report.

### What should change?

| Time window | Calls that match | Rows in `Calls.xlsx` |
| --- | --- | --- |
| 10:00–10:20 (±10 min) | 10:00 and 10:15 | 12 and 19 |
| 10:05–10:15 (±5 min) | 10:15 | 19 |

Calls exactly at the start or end of a window count. The 10:21 call falls outside both windows and stays visible in grey.

The **Financial** view shows ₹3 lakh sent to account B and ₹2 lakh sent to account C within four minutes of the deposit. These amounts add up to ₹5 lakh. Timing alone cannot establish who owns the account or whether a caller was involved.

## Prototype limits

- **Fictional data only.** The six events are built into the demo. It cannot import real evidence. Please keep personal and case information out of the demo.
- **Scripted assistant.** The time filters and totals use the sample records. The English and Tamil questions use prepared replies. No AI model runs in the prototype.
- **Temporary session.** Switching cases clears the chat and report draft. Reset reloads the demo. There are no user accounts or permanent storage.

## Run from source

The interface uses React and TypeScript. To work on it locally, install Node.js 22.13 or a newer LTS release, npm and Google Chrome.

```sh
git clone https://github.com/ssidmay7-ai/Nexus.git
cd Nexus/frontend
npm ci
npm run dev
```

Open the local address shown in the terminal. Run the following commands from `frontend`.

| Command | What it does |
| --- | --- |
| `npm test` | Checks the call windows, transfer totals and scripted answers. |
| `npm run demo` | Builds the standalone `NEXUS.html` in the repository root. |
| `npm run check` | Runs the tests, rebuilds the demo and checks it in Chrome at 1280 × 800 and 1440 × 900 with network requests blocked. Refreshes the screenshots. |

[Sample data and calculations](frontend/src/service.ts) · [Assistant replies](frontend/src/assistant.ts) · [Browser tests](frontend/tests/demo.mjs) · [Third-party notices](THIRD_PARTY_NOTICES.txt)
