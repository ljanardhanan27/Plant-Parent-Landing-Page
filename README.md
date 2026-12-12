<div align="center">

<!-- Animated Wave Header -->
<img src="https://capsule-render.vercel.app/api?type=waving&color=0:1e3a24,50:2d5a27,100:4a7c59&height=210&section=header&text=Sprout%20Pot&fontSize=64&fontColor=fff5b5&animation=fadeIn&fontAlignY=38&desc=Plants%20that%20glow%20when%20they%20need%20you.&descAlignY=62&descSize=20" width="100%" />

<!-- Dynamic Live Status Ticker -->
<a href="https://plant-parent-landing-page-u08q2694o.vercel.app/">
  <img src="https://readme-typing-svg.demolab.com?font=Fira+Code&weight=600&size=18&duration=2600&pause=1000&color=8FC0A9&center=true&vCenter=true&width=580&lines=%F0%9F%8C%B1+Happy%3A+All+good.+Your+plant+is+thriving.;%F0%9F%92%A7+Thirsty%3A+Hey%2C+it+is+time+for+a+drink.;%E2%9C%A8+Off+balance%3A+Check+moisture+%26+soil+pH.;%F0%9F%9A%80+Startup+Lab+Customer+Discovery+MVE." alt="Sprout Pot Live States" />
</a>

<br/>

<!-- Primary Live Demo Button -->
<a href="https://plant-parent-landing-page-u08q2694o.vercel.app/">
  <img src="https://img.shields.io/badge/LIVE_DEMO-TRY_SPROUT_POT-2d5a27?style=for-the-badge&logo=vercel&logoColor=fff5b5&labelColor=1b2a1f" alt="Live Demo" />
</a>

<br/><br/>

<!-- Unified Color Palette Badges -->
<img src="https://img.shields.io/badge/Analytics-Vercel_Live_Tracking-2d5a27?style=flat-square&logo=vercel&logoColor=fff5b5&labelColor=1b2a1f" alt="Vercel Analytics" />
<img src="https://img.shields.io/badge/Waitlist-Google_Sheets_%2B_Apps_Script-2d5a27?style=flat-square&logo=googlesheets&logoColor=fff5b5&labelColor=1b2a1f" alt="Google Apps Script" />
<img src="https://img.shields.io/badge/Stage-Customer_Discovery_MVE-2d5a27?style=flat-square&logo=leaflet&logoColor=fff5b5&labelColor=1b2a1f" alt="Stage" />
<img src="https://img.shields.io/badge/Stack-Static_HTML_%2B_JS-2d5a27?style=flat-square&logo=html5&logoColor=fff5b5&labelColor=1b2a1f" alt="Stack" />

</div>

---

## Meet the Glow Crew

Every plant has a personality. Sprout Pot pairs a soil probe, a glowing figurine, and a companion app so your shelf talks to you before a leaf ever droops.

<table>
  <tr>
    <td align="center" width="33%">
      <h3>🌱 Happy</h3>
      <p><b>Soft Steady Fairy Light</b></p>
      <p><i>"All good. Your plant is thriving."</i></p>
      <sub>Moisture <b>62%</b> • pH <b>6.5</b><br/>Monstera is living its best life.</sub>
    </td>
    <td align="center" width="33%">
      <h3>💧 Thirsty</h3>
      <p><b>Gentle Pulsing Glow</b></p>
      <p><i>"Water me before I get dramatic."</i></p>
      <sub>A calm visual nudge right on your shelf so you never have to guess.</sub>
    </td>
    <td align="center" width="33%">
      <h3>✨ Off Balance</h3>
      <p><b>Warm Twinkle Alert</b></p>
      <p><i>"Something feels off in my soil."</i></p>
      <sub>Flags pH drift or overwatering and pings your custom water schedule.</sub>
    </td>
  </tr>
</table>

---

## The Startup Lab Experiment

> [!NOTE]
> **Why build a landing page before hardware?**
> Before soldering a single soil probe or ordering custom figurines, we built Sprout Pot as a **Minimum Viable Experiment (MVE)** for **Startup Lab**. Instead of guessing if plant parents want a glowing pot, we shipped an interactive prototype to Vercel and let real traffic vote with their clicks and emails.

<table>
  <tr>
    <td align="center" width="25%"><b>👀 Unique Visits</b><br/><sub>Real top-of-funnel demand tracked via Vercel</sub></td>
    <td align="center" width="25%"><b>🎮 Live Interaction</b><br/><sub>Clicks on Happy, Thirsty & Off Balance states</sub></td>
    <td align="center" width="25%"><b>📈 Conversion Rate</b><br/><sub>Waitlist Signups ÷ Unique Visitors</sub></td>
    <td align="center" width="25%"><b>💬 Discovery Data</b><br/><sub>Struggle, decor vibe & price sensitivity</sub></td>
  </tr>
</table>

---

## Inside the Discovery Funnel

Most waitlist forms ask 6 questions upfront and lose half their visitors. Sprout Pot splits signup into two zero-friction steps so we capture the email first, then enrich the exact same row with discovery answers.

```mermaid
flowchart LR
    A[🌿 Visitor Lands<br/>on Vercel] --> B[✨ Plays with<br/>Mood Preview]
    A -.-> C[(📊 Vercel Analytics<br/>Unique Visits)]
    B --> D[📧 One-Tap Email<br/>Signup]
    D --> E[(📗 Google Sheet<br/>Row Created)]
    D --> F[🎯 Optional Tap Qs<br/>Struggle • Decor • Price]
    F --> E

    style A fill:#1b2a1f,stroke:#4a7c59,color:#fff5b5
    style B fill:#1b2a1f,stroke:#4a7c59,color:#fff5b5
    style C fill:#2d5a27,stroke:#8fc0a9,color:#ffffff
    style D fill:#1b2a1f,stroke:#4a7c59,color:#fff5b5
    style E fill:#2d5a27,stroke:#8fc0a9,color:#ffffff
    style F fill:#1b2a1f,stroke:#4a7c59,color:#fff5b5
```

---

## Repo Map

```text
Plant-Parent-Landing-Page/
├── index.html          # Interactive mood preview, phone UI, native signup & Vercel Analytics
├── config.js           # Holds SHEET_ENDPOINT (runs in browser-only demo mode if empty)
└── apps-script/
    └── Code.gs         # Google Apps Script web app that logs & updates the Waitlist tab
```

<details>
<summary><b>⚡ Connect Google Sheets in 5 Minutes (Click to Expand)</b></summary>

<br/>

1. Create a new **Google Sheet**.
2. Open **Extensions > Apps Script**, paste in `apps-script/Code.gs`, and save.
3. Click **Deploy > New deployment > Web app** (`Execute as: Me`, `Who has access: Anyone`).
4. Paste the `/exec` URL into `config.js` as `SHEET_ENDPOINT`.
5. Open `index.html`, submit a test email, and check the **Waitlist** tab.

> [!TIP]
> Anytime you edit `Code.gs`, publish the update via **Deploy > Manage deployments > Edit > New version**. Leave `SHEET_ENDPOINT` blank to test in browser-only demo mode.

</details>

---

<div align="center">
  <img src="https://capsule-render.vercel.app/api?type=waving&color=0:4a7c59,50:2d5a27,100:1e3a24&height=95&section=footer" width="100%" />
</div>
