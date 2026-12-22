[![Ashok M — Research economist in Bengaluru, India](.github/profile/ashok.svg)](https://mashok21.com/)

**[Website](https://mashok21.com/)** · [Research](https://mashok21.com/research) · [Writing](https://mashok21.com/writing) · [Teaching](https://mashok21.com/teaching) · [LinkedIn](https://www.linkedin.com/in/ashokm-ca-cfa/) · [ORCID](https://orcid.org/0009-0003-1163-1932)

## How does credit shape investment?

My [doctoral research at Srinivas University](https://mashok21.com/doctoral-research) examines how credit conditions influence investment in AI among NASDAQ-100 firms. I draw on Austrian capital theory to study how firms choose which projects to fund and when.

I teach economics and statistics and consult for [Stonelink Investment Labs](https://mashok21.com/consulting). I also founded [Mannheim Capital](https://mashok21.com/mannheim-capital), a mutual fund distribution practice.

## Explore my work

### [Mutual fund analysis](https://github.com/mashok21/mutualfundsanalysis) · Python

Which funds look alike, and how much can their characteristics tell us about next month? This project uses principal component analysis and clustering to compare schemes. It separates regression analysis of same-month relationships from forecasting. No fitted model beat a zero-return forecast on the final holdout. [Try the clustering example with 90 fictional funds](https://github.com/mashok21/mutualfundsanalysis/tree/main/examples). The original dataset is proprietary.

### [Economics lab](https://mashok21.com/lab) · Interactive models

A machine generates 10 units of receipts each month it operates. What does a three-month delay cost in the first year? Change the start date in *The cost of a delay* and compare cumulative receipts with the original plan.

[Run the five models and three Python experiments](https://github.com/mashok21/economics-lab) · [Read about the timing of capital](https://mashok21.com/writing/timing-of-capital)

<details>
<summary><strong>About this repository and local setup</strong></summary>

This repo is the source of the personal website above.

- **Front end:** Vite + React 18 with static HTML for each route. Pages cover research, teaching, experience,
  qualifications, Mannheim Capital, IBBI valuation and more (`src/pages/`).
- **Server:** a small Express service in `server/` (see `server/.env.example` for its settings).
- **Deployment:** configured for Vercel (`vercel.json`). `npm run build` builds the site and
  generates the HTML, CVs, research citations, per-page share images, RSS and sitemap.
- **Automation:** GitHub Actions run a build check (`ci.yml`) and a daily sync of writing from
  Mannheim Capital (`sync-mannheim-writing.yml`).
- **Content:** page content lives in `src/data/`, sourced from `master_profile.md`.

### Run locally

```bash
npm ci
npm run dev
```

For generated downloads and full static pages, run `npm run build` then `npm run preview -- --port 4193`. Run `npm run check` in another terminal with Edge installed.

</details>
