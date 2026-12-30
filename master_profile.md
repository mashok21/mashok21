# Master Profile — Ashok M

Source: LinkedIn profile PDF export (`Ashok_M_LinkedIn_Full_Profile.pdf`), parsed 2026-08-14.
This file is the single source of truth for mashok21.com. Items marked `[MISSING]` need input before the relevant section can be finalized.

**Shared components (`src/components/`):** `SectionHeader` (page eyebrow/title/intro), `Section` (the `<section className="entry-group"><h2 className="entry-group__title">` wrapper, used by every named subsection across every page), `EntryList` (the `<ul className="entry-list"><li className="entry">` wrapper for title/meta/note rows), `ExternalLink` (`target="_blank" rel="noreferrer"` anchor). Page components should reuse these rather than hand-rolling the markup.

---

## 1. Identity & Positioning

**Name:** Ashok M, CFA, FCA
**Headline (LinkedIn):** Research Economist | CFA · CA
**Location:** Bengaluru, Karnataka, India
**Public profile:** linkedin.com/in/ashokm-ca-cfa

**Role order (per site brief):** research economist, investment practitioner, educator.

**Credentials:** CFA Charterholder (CFA Institute, Jan 2011, Credential ID 113338648); Fellow Chartered Accountant (FCA), Institute of Chartered Accountants of India — Membership No. 215655, admitted as Associate (ACA) 22 Feb 2005, admitted to Fellowship (FCA) 26 Oct 2015; PhD scholar in Economics, Srinivas University (in progress); Registered Valuer, Securities or Financial Assets (Insolvency and Bankruptcy Board of India, IBBI, Jan 2021, Credential ID IBBI/RV/13/2021/13794).

**Research interests (CV, verbatim):** Austrian capital theory and business cycles. Intertemporal coordination and entrepreneurship. Interest-rate dynamics and credit cycles in Indian markets. Disequilibrium economics.

**Home page treatment:** minimal — headshot, eyebrow location, name, bio paragraph, action row (LinkedIn, Download CV), and an Interests list, in the same left-aligned layout as every other page on the site. Qualifications, Education and Honors were moved off Home entirely onto a new dedicated `/qualifications` subpage (nav tier alongside the other subpages), reusing the same `EntryList` component and page layout. Data: `src/data/qualifications.js` (qualifications + honors) and `src/data/education.js` (unchanged); Home's own data trimmed to just `interests` in `src/data/home.js`. A centered-landing-page variant was tried and explicitly reverted — Home stays left-aligned like the rest of the site.

**Headshot:** cropped from the LinkedIn profile photo (the current professional headshot, not a passport photo) — `public/images/ashok-headshot.jpg`. Used as a small circular image on the Mannheim Capital subpage.

**Mannheim Capital, professional practice areas:** boutique wealth practice, Bengaluru. Offers mutual fund distribution (MFD) and, separately, IBBI-registered valuation services for securities and financial assets, alongside portfolio construction and macro-driven asset allocation for HNW clients. Source: CV (`Ashok_M_CV_IIM_Calcutta_2026.pdf`).

**About (LinkedIn, verbatim):**
> I work at the intersection of economic theory, capital markets and real-world investment practice. My focus is on capital allocation, credit dynamics and business cycles in the Indian economy.
>
> Currently completing doctoral research in Economics alongside an independent macro research engagement on Indian capital markets. The research and the practice inform each other directly.
>
> Over two decades I have worked across equity research, investment banking, wealth management and CFO roles. I am a Chartered Accountant and CFA Charterholder. I run Mannheim Capital, a boutique wealth practice in Bengaluru. mannheimcapital.com

---

## 2. Continuous Learning (Licenses & Certifications — 22 total)

**Site treatment:** each entry's issuer name links out where the author supplied a live verification URL (14 of 21, corrected several credential-ID OCR misreads from the original LinkedIn screenshots in the process — see below). The remaining 7 fall back to the issuing organization's homepage rather than a guessed or constructed verify link. Implemented in `src/data/certifications.js`. The former "AI and Tooling" bucket is split into four groups (Frontend; Backend and Full-Stack; AI and Agent Orchestration; Data and Python) that mirror the architecture layers of austrianprocess.com — the same tech-stack-as-narrative principle used on the Austrian Process page.

Frontend
- Introduction to JavaScript — Great Learning — Issued Aug 2026 — Credential ID BJWLOGFC

Backend and Full-Stack
- Full Stack Web Development with MERN Stack — Great Learning — Issued Aug 2026 — Credential ID QTVXTJMW
- C for Beginners — Great Learning — Issued Aug 2026 — Credential ID RXEIULLC

AI and Agent Orchestration
- Claude Code in Action — Anthropic — Issued Aug 2026 — Credential ID jn4pet5dsqgu
- Certificate of Completion: AI Fluency Framework & Foundations — Anthropic — Issued Aug 2026 — Credential ID cxi7mj9yzs8h
- AI Fluency: Framework & Foundations — Anthropic — Issued Aug 2026 — Credential ID cxi7mj9yzs8h
- AI Agent Workflows Using LangGraph — Great Learning — Issued Aug 2026 — Credential ID NBLBREOQ (corrected; verify URL extracted directly from the certificate PDF's text layer)
- TCS iON Career Edge - Generative AI Essentials — Tata Consultancy Services — Issued 27 Aug 2026 — Cert ID 8766-33344903-1016. Course 05–27 Aug 2026; assessment score 92/100 (pass mark 60), Completed/Pass. No public verify URL found; links to tcsion.com homepage. Source: certificate and activity report PDFs found in Windows Downloads folder.
- Foundation: Introduction to LangGraph - Python — LangChain — Issued Aug 2026 — Credential ID lcopyzzetp
- AI For Everyone — DeepLearning.AI — Issued Oct 2021 — Credential ID DQNYV34AHLSS

Data and Python
- Python for Data Science and Machine Learning Bootcamp — Udemy — Issued Oct 2021 — Credential ID UC-59e88d7a-0769-4a20-8004-8e92567a536d
- The Complete Python Bootcamp From Zero to Hero in Python — Udemy — Issued Oct 2021 — Credential ID UC-80ffc661-0276-4f33-bcc8-019f44d2cac6
- Data Analysis with Pandas and Python — Udemy — Issued Feb 2020 — Credential ID UC-54c64218-39de-4e25-9cd3-57191fb605f3 (found via Drive; the file was misfiled under a LangGraph-course filename but its actual content is this certificate)
- Python 3 Programming Specialization — University of Michigan — Issued Sep 2020 — Credential ID 2NEJHWE9MX2V
- Python for Everybody Specialization — University of Michigan — Issued Aug 2020 — Credential ID SRB74TUQW5PZ
- MTA: Introduction to Programming Using Python — Microsoft — Issued 11 Apr 2021 — Proctored exam. Certification number C7E3AB-86X6EA (corrects "H751-9138," a typo/OCR error repeated across three resumes; verified against the actual Microsoft Learn credential page, `Credentials - ashokm-9619 _ Microsoft Learn.pdf`, found in the local Windows Downloads folder at `/mnt/c/Users/91994/Downloads/`). Public profile: learn.microsoft.com/en-us/users/ashokm-9619/. Status: Active.

Econometrics and Research Methods
- Summer Research Methodology Workshop — Indian Institute of Management Bangalore (IIM Bangalore) — 20–25 Apr 2026, six days. Source: IIMB Research & Publications Department acceptance/confirmation emails ("Summer Research Methodology Workshop 2026 (April 20-25, 2026)"), found via Gmail. "Covered advanced research design, empirical methods, and publication-oriented thinking, useful for bridging theory with real-world application."
- Workshop on Applied Econometrics Using STATA, R and Python — Dr. B.R. Ambedkar School of Economics University (BASE University), Bengaluru, jointly with RV University — 21–25 Jul 2025, one week. Source: certificate of participation (`2025_BASE_RVU_Applied_Econometrics_Workshop_Participation_Certificate.jpg`), found via Drive. Focused on empirical modelling using STATA, R, and Python.
- Qualitative Research Methods — University of Amsterdam — Issued Jul 2025 — Credential ID 0DMS583FLKID

Finance and Markets
- CFA Charterholder — CFA Institute — Issued Jan 2011 — Credential ID 113338648
- Fellow Chartered Accountant (FCA) — Institute of Chartered Accountants of India — Membership No. 215655. Admitted as Associate (ACA) 22 February 2005; admitted to Fellowship (FCA) 26 October 2015. Verified against the scanned ICAI Certificates of Membership themselves (ACA certificate dated 31 Mar 2005; FCA certificate dated 31 Oct 2015), found via Drive — corrects an earlier version of this file that had guessed 208365 / May 2003 / May 2013 and wrongly dismissed 215655 as just a LinkedIn badge artifact.
- Registered Valuer – Securities or Financial Assets — Insolvency & Bankruptcy Board of India (IBBI) — Issued Jan 2021 — Credential ID IBBI/RV/13/2021/13794. Preceded by the underlying Valuation Examination, passed 22 Oct 2020 (Certificate No. IBBI/SFA/001706, Enrolment No. 2000113029), source: exam certificate (Google Drive).
- Decentralized Finance (DeFi) Infrastructure — Duke University — Issued Nov 2022 — Credential ID WKHX4AEGA7JX

---

## 3. Professional / Practitioner Experience

- **Research Economist**, Stonelink Investment Labs Pvt Ltd — Jan 2026–Present, Bengaluru, Hybrid. Independent macro research engagement focused on capital markets. Produces periodic commentary on credit conditions, liquidity cycles, and interest-rate transmission, analysed through an Austrian capital theory lens, to inform capital allocation decisions for investment teams.
- **Founder**, Mannheim Capital — Apr 2014–Present, Bengaluru, Full-time, On-site. Boutique wealth practice: "for investors who have moved past the noise and want one trusted relationship to bring order to their financial life." Offers mutual fund distribution (MFD) and, separately, IBBI-registered valuation services for securities and financial assets, alongside portfolio construction and macro-driven asset allocation for HNW clients. Tagline: "Structured. Enduring. Measured." mannheimcapital.com

**Site treatment:** the full chronology above (Stonelink through the S B Billimoria articleship) lives on a dedicated `/experience` subpage (`src/data/experience.js`, `src/pages/Experience.jsx`), reverse-chronological, split into Current/Past. The Mannheim Capital entry there links through to `/mannheim-capital` rather than duplicating its detail. A dedicated `/mannheim-capital` subpage sits in the main nav, alongside Austrian Process and IBBI Valuation, carrying a brief practice description plus links to the practice's own published articles at mannheimcapital.com/writing. Deliberately kept to a link-out list, not a sales page, since the practice is a live regulated advisory business, not a portfolio project. Article list sourced live from mannheimcapital.com/writing on 2026-08-14 (10 articles, titles/dates/URLs in `src/data/mannheimWriting.js`) — re-check that page periodically since it will grow. The footer's "Mannheim Capital", "Austrian Process" and "LinkedIn" links all go straight to the external sites, not internal routes.

**IBBI valuation, site treatment:** its own dedicated `/ibbi-valuation` subpage, same main-nav tier as Austrian Process and Mannheim Capital. Content covers the verified credential (Registered Valuer, Securities or Financial Assets, IBBI, issued Jan 2021, Credential ID IBBI/RV/13/2021/13794) and the underlying Valuation Examination passed Oct 2020, a generic factual description of what that IBBI category covers (Companies (Registered Valuers and Valuation) Rules, 2017), an Assignments section summarizing the nature of engagement history without naming client companies, and a Resources section linking to ibbi.gov.in and the IOV Registered Valuers Foundation (iovrvf.org).

**Assignments detail (source: Final Valuation Report files found via Drive for two clients, company names deliberately omitted from the site):** both clients were unlisted private limited companies, valued via the Income Approach (Discounted Free Cash Flow method), going-concern basis, CAPM-derived cost of equity. One is a Bangalore/Detroit AI-robotics hardware company – multidisciplinary engineering spanning AI, power electronics, control systems and manufacturing, building an autonomous mobile robot line (the Sherpa AMR) – with two separate confirmed valuation rounds on file: a Nov 2025 report (VRIN IOV/2025-2026/11234, valuation date 5 Oct 2025) for further issue of share capital by private placement under Section 42, and a Mar 2026 report (VRIN IOV/2025-2026/12050, valuation date 17 Mar 2026) explicitly for further issue of share capital by preferential allotment under Section 62(1)(C) read with Rule 13(1) of the Companies (Share Capital and Debentures) Rules, 2014 – this second round is the one the site's Section 62(1)(c) citation matches, confirmed accurate, no discrepancy. The other client is a Bangalore software/business-analytics consultancy also active in AI, VR/AR, chatbots and IoT, valued for a share buy-back under Section 68 of the Companies Act, 2013 read with the Companies (Share Capital and Debentures) Rules, 2014. All reports cite compliance with Section 247 of the Companies Act, 2013, the Companies (Registered Valuers and Valuation) Rules, 2017, and carry an IOV Valuation Report Identification Number (VRIN). Per the user's explicit instruction, the site emphasizes further issue of shares as the main assignment type, since that reflects the bulk of the practice; buy-back is folded into "assignments" generically rather than itemized, to avoid the summary reading as a two-item client list. The site's Assignments section now also hints at sector (deep-tech manufacturing / AI-robotics hardware, and technology services / software-analytics) without naming either company.
- **Chief Financial Officer**, Medicount India — Jan 2018–Mar 2021. Led financial strategy, budgeting, cash flow and governance for a healthcare technology company. Worked closely with leadership on pricing, capital allocation and strategic decisions.
- **Investment Banking Analyst (Private Markets)**, RiverBridge Investment Advisors Private Limited — Feb 2013–Feb 2014, Chennai Area. Financial analysis, valuation and due diligence for private market transactions. Supported deal structuring and investment memoranda from financial modelling through to execution.
- **Wealth Management & Portfolio Research**, Wealth Advisors (India) Pvt Ltd — Jan 2011–Feb 2013, Chennai Area. Fund and manager research across asset classes to support portfolio construction and asset allocation. Evaluated portfolio performance and risk metrics and translated market views into client investment guidance.
- **Senior Research Analyst**, Irevna (part of Crisil, a company of S&P Global) — Jun 2006–Dec 2010, Chennai, Hybrid. Equity research tracking global equities, covering company valuation, financial statement analysis and sector coverage. Produced research reports and investment insights grounded in fundamental and comparative valuation. Included onsite assignments embedded with the research teams of Bank of America and Credit Suisse.
- **Assistant Audit Manager**, Deloitte — Sep 2005–May 2006, Bangalore. Statutory audit and financial reporting for corporate clients.
- **Article Trainee**, S B Billimoria & Co, Chartered Accountants (Member firm of Deloitte) — Jul 2001–Jun 2004, Bengaluru, Apprenticeship. CA articleship covering audit, accounting and compliance functions.

---

## 4. austrianprocess.com

Source: read directly from the `austrianprocess` codebase (`/home/ashok/projects/austrianprocess`, both frontend and backend repos), not LinkedIn. Facts below are traced to specific files; see inline citations.

**Live URL:** https://www.austrianprocess.com

**What it is:** An educational platform translating Austrian School economics (Mises, Hayek, Lachmann, Böhm-Bawerk, Rothbard, and others) into interactive tools and data dashboards. Tagline: "Austrian Economics, applied." (`frontend/public/index.html`, `frontend/src/pages/LandingPage/index.js`)

It ships eight tools, each its own route: Why Austrian (a practitioner critique of mainstream equilibrium models), the Garrison Triangle, live FRED interest-rate telemetry with historical crisis annotations, a central-planning simulator built around Mises's economic calculation argument, the Ask Austrian RAG chatbot, a scored quiz on Austrian concepts, a curated reading shelf, and long-form explainers.

**The Hayekian-Garrison Triangle:** `frontend/src/components/GarrisonTriangle/index.js`, rendered at `/garrison-triangle`. A hand-built inline SVG, not a chart-library visualization. It is driven by a single time-preference slider (1–9): moving it interpolates two triangles, an "Initial Phase" and a "Later Phase," showing how time preference (savings versus consumption) determines the length of the production structure and how that investment compounds into future output. No live screenshot existed anywhere in the repo (there was one unused, orphaned reference PNG that isn't what the live tool actually renders), so a fresh screenshot was captured directly from the live public page and saved to `public/images/garrison-triangle.png` for use on this site.

**The RAG system, "Ask Austrian":** A two-service architecture, documented in `backend/README.md`:
React frontend → Express gateway (`server.js`) → FastAPI service (`app.py`) → LangGraph agent (`agent.py`) → MongoDB Atlas Vector Search (`ragchunks` collection) → local `sentence-transformers` embeddings (`all-MiniLM-L6-v2`) → Gemini (`gemini-3.6-flash`) as primary LLM with Claude (`claude-sonnet-5`) as automatic fallback.

The agent is a compiled LangGraph state graph (`check_advice → retrieve → generate → guard_compliance`) with per-session conversation memory. It retrieves from a governed corpus of 28 primary-source texts (Mises's *Human Action*, *Socialism*, *The Theory of Money and Credit*; Rothbard's *Man, Economy, and State*, *America's Great Depression*; Menger's *Principles of Economics*; Böhm-Bawerk's *The Positive Theory of Capital*; Hayek, Hoppe, Lachmann, Horwitz, Boettke and others), tracked with SHA-256 provenance and typed eligibility status in `corpus/manifest.json`. Two independent, cross-language guardrails (a shared regex pre-filter and a post-generation compliance scan) stop it from giving financial or investment advice, refusing and overwriting any response that reads as advice.

**Tech stack (verified, with two corrections to what was assumed elsewhere):**
- Frontend: React (Create React App), deployed on Vercel with `@vercel/analytics`. (`frontend/package.json`, `frontend/vercel.json`)
- Backend: split into two services — an Express gateway for routing, rate limiting and CORS, and a separate Python FastAPI/LangGraph service for the actual RAG and LLM logic. (`backend/server.js`, `backend/app.py`, `backend/requirements.txt`)
- **Correction:** the backend is deployed on **Railway**, not Vercel. Evidence: dedicated `Dockerfile.express`/`Dockerfile.fastapi` with Railway-specific comments, a `backend/.railway` directory, and `frontend/.env.production` pointing at a `railway.app` backend URL.
- **Correction:** there is no GitHub Actions deployment pipeline. The only workflow found (`frontend/.github/workflows/agent-docs-discipline.yml`) is a commit-message linter, not a build/deploy job. Deployment appears to run on Vercel's and Railway's native git-push-to-deploy integration.
- Persistence and vector search both run on MongoDB Atlas — no separate vector database.
- Two separate GitHub repos: `mashok21/austrianprocess` (frontend) and `mashok21/austrianprocess-backend` (backend).

**Site treatment:** the project-specific tech stack detail above is source material, not page copy — it does not appear on the `/austrianprocess` page itself. Per explicit instruction, all "tech stack" content is consolidated onto its own dedicated `/tech-stack` subpage instead (nav tier alongside Austrian Process, Mannheim Capital, IBBI Valuation), covering: full-stack web development (MERN — React, Node, Express, MongoDB), sourced from DCT Academy's Post Graduate Program in Full Stack Web Development (dual certification: Front End, then Full Stack — found via Drive, `dct-academy-brochure-new.pdf`) and Great Learning's MERN certificate; Python (University of Michigan / Coursera specializations, formal) and broader data science (self-taught, reinforced by the Learnbay/ExcelR instructor role); and two projects — the Stonelink Monte Carlo Portfolio Risk Simulation Engine (Django/DRF + NumPy backend on Railway, React/Vite frontend on Vercel; codebase is client-confidential per its own governance documentation, "git-managed version control workspace is strictly restricted to internal model owners") and Mutual Fund Analysis (public repo, github.com/mashok21/mutualfundsanalysis — PCA, clustering, and a governed forecasting exercise on mutual fund scheme data; underlying dataset is proprietary and not included in the repo). Implemented in `src/pages/TechStack.jsx`.

**Links added (user-directed, 2026-08-14):** despite the Stonelink governance doc's confidentiality language, the user asked to link the actual GitHub repos anyway — found via `gh repo list mashok21`: `github.com/mashok21/stonelink-monte-carlo-simulation` (backend) and `github.com/mashok21/stonelink-monte-carlo-simulation-frontend` (frontend), both **private**. Site copy links them labeled "(private repositories)" so visitors understand a 404/access-denied is expected. Also added: DCT Academy homepage (dctacademy.com, from the brochure's contact footer); University of Michigan Python for Everybody course (coursera.org/specializations/python) and Python 3 Programming course (coursera.org/specializations/python-3-programming), each paired with its existing certificate-verification link already in `certifications.js`; and Learnbay (learnbay.co) / ExcelR (excelr.com) homepages. Stonelink Investment Labs itself has no confirmed official LinkedIn page or homepage — web search only surfaced a corporate-registry listing (thecompanycheck.com, CIN U74999TN2019PTC131504) and unrelated same-named companies; not linked pending the user supplying the actual URL.

The Ask Austrian RAG system's implementation detail (LangGraph agent, MongoDB Atlas vector index, local sentence-transformer embeddings, Gemini primary model with Claude fallback, the pre-filter/post-generation guardrail pair) also lives only on `/tech-stack` now, per the same "no tech jargon" instruction. The `/austrianprocess` page's "Ask Austrian" section keeps only what it does (grounded in 28 primary texts, answers from the texts rather than a general model's prior knowledge, two independent guardrails against financial/investment advice) and drops how it's built.

**Other applied-capability highlights, for use if the page has room:**
- A versioned, rollback-safe RAG index: each ingestion build writes to a new `ragchunks_v{N}` collection with deterministic, hash-based chunk IDs, and promotion to production is a blue-green env-var flip, not a destructive rewrite (`backend/docs/ADR/0001-versioned-collections-and-chunk-identity.md`).
- Dual-provider LLM failover that is mid-stream safe: it falls back from Gemini to Claude on auth/rate-limit/timeout errors, but refuses to silently switch providers once tokens have already streamed to a client, surfacing a visible error instead of stitching together a mixed answer.
- A dedicated RAG evaluation harness (`backend/scripts/evaluation/`) measuring retrieval and generation quality, plus dated build/evaluation reports, rather than shipping the pipeline untested.
- A custom autonomous build-loop tool (`.devagent/`): a GPT-5.6 assessment → Claude Code implementation → pytest verification → human review cycle used to build parts of the project itself. Distinctive but optional to surface publicly; flagged here for a call on whether to include it.

---

## 5. Teaching (current and past roles, subjects, pedagogy)

- **Adjunct Professor**, Srinivas University — Sep 2025–Present, Bengaluru, Part-time, On-site. Teaching Statistics for Decision Making, Managerial Economics and Business Research Methods to MBA students across two semesters. All three courses are practitioner-anchored, with emphasis on reading quantitative patterns and economic reasoning in real business contexts, not mechanical application of methods.
- **Adjunct Faculty**, JAIN Online, JAIN (Deemed-to-be University), Bengaluru — Aug 2026, Fully Online. Business Economics, Foundation Course Series for MBA and BBA (course codes 26VMBFC102 and 26VBXFC104 respectively). Four live sessions each, Saturdays 1/8, 8/8, 22/8 and 29/8/2026, one module per session. Source: email correspondence with Dr. Sonia Singh (Associate Professor & Program Head - Management, JAIN Online), "Foundation Course allocation- July 26 batch" thread, 3 Jul 2026.
- **Board of Studies Member (Invited Industry Expert)**, JAIN Online, JAIN (Deemed-to-be University), Bengaluru — 24 Jun 2025, Bengaluru. Invited ahead of the Adjunct Faculty engagement above, as a Chartered Accountant with an investment industry background, to contribute to curriculum design and syllabus review for Academic Year 2025-2026. Source: Certificate of Appreciation issued by JAIN Online's Centre for Distance and Online Education, signed by Dr. A. Sakthivel (Head - IQAC & Compliance) and Prof. Reji Meprathe (Head of Academics).
- **Adjunct Faculty**, RV University, School for Continuing Education & Professional Studies (SCEPS) — Apr 2026–Jun 2026, Bengaluru, Hybrid. Course CE6025, Indian Ethos and Business Ethics, EMBA Program (Term VII). Blended course for a cohort of mid-to-senior working professionals. Source: session slides and question papers found via Drive (`CE6025_Indian_Ethos_Ethics` folder). Content pairs Western business-ethics frameworks with Indian philosophical concepts rather than teaching them separately: the Fraud Triangle (Pressure/Opportunity/Rationalisation) mapped to Raga/Maya/Viveka; information asymmetry mapped to Satya; the Triple Bottom Line mapped to Dharma and Lokasamgraha (from the Bhagavad Gita); a dedicated Vedanta session contrasting US (individual autonomy), Korean/Japanese (group harmony) and Indian (interconnected duty via Dharma) models of work culture; Sthitaprajna (equanimity) applied to crisis leadership; and Gandhian Trusteeship contrasted with shareholder capitalism. Case studies used: Satyam, Wells Fargo, Theranos, Infosys Foundation, Patagonia. Site treatment: this detail is now reflected in the Teaching page description (`src/data/teaching.js`), replacing a generic one-line summary, per explicit instruction not to let it read as an undifferentiated "laundry list" entry.
- **Adjunct Faculty**, School of Business, RV University — Jan 2026–Apr 2026, Bengaluru, Part-time, On-site. Teaching Ethical Foundations of Finance & Auditing to undergraduate management students, with emphasis on classical moral philosophy, particularly Adam Smith's framework, applied to contemporary financial decision-making. Focus on developing normative reasoning alongside technical competence.
- **Visiting Faculty**, School of Business and Management, CHRIST (Deemed to be University) Bangalore — Nov 2022–Feb 2023, Bengaluru, Kengeri campus, Part-time, On-site. Taught Digital Technology in Finance (MBA545F) to MBA Finance-specialization students, situating technologies like blockchain within broader capital market and institutional contexts rather than as a standalone tool. Source: Gmail correspondence with MBA students (attendance dispute for 19 Nov 2022 session, class-postponement request 30 Dec 2022, DTIF quiz-retry request 14 Feb 2023).
- **Faculty**, The Institute of Chartered Accountants of India (ICAI), Bengaluru Branch — 2022. Taught Economics for Finance to CA Intermediate students. Source: `Ashok_M_Resume_General_2023.docx` (found via Drive); corroborated by a 2022 LinkedIn-style resume snippet ("Faculty, ICAI, Mar 2022–Present, Teaching Economics for intermediate level").
- **Faculty**, The Institute of Cost Accountants of India (ICMAI) — 2022. Taught Advanced Corporate Accounting to CMA Final students. Source: `Ashok_M_Resume_General_2023.docx` (found via Drive).
- **CFA Trainer**, EduPristine — 2012–2016, with guest sessions resumed in 2020, Chennai/Bengaluru, Part-time. Taught Financial Reporting and Analysis, Economics and Alternative Investments for CFA Levels I and II. Over 100 hours of classes, feedback ratings above 4.2/5. Designation "Assistant Professor" per EduPristine's 2015 faculty policy email; base rate ₹1,380/hour as of the 2020 re-engagement. Source: `Ashok_M_Resume_General_2023.docx` and Gmail correspondence with EduPristine/eneev.com (payment records, feedback emails, 2020 "Guest Faculty with Edupristine" thread), found via Drive/Gmail.
- **Instructor – Data Science**, Learnbay and ExcelR — Jan 2022–Dec 2023, Bengaluru, Part-time, Hybrid. Taught a full-cycle, roughly 40-session data science curriculum in R and Python: statistical foundations (descriptive statistics, hypothesis testing, ANOVA, chi-square), regression and classification (linear and multiple regression, logistic regression, decision trees, KNN, SVM, Naive Bayes, and ensemble methods including Random Forest, XGBoost and LightGBM), unsupervised learning (hierarchical and K-means clustering, DBSCAN, PCA, association rules, recommendation systems), neural networks, text mining, and time-series forecasting, through to model deployment and a capstone project. Mentored around 200 students across two institutions. Source: day-wise curriculum folder structure on the ExcelR training Drive account (Days 1–40), found via Drive.

**Pedagogy note (draft, single line to be refined into site copy):** Teaching is practitioner-anchored across all roles — emphasis on economic reasoning and quantitative judgment in real business contexts rather than mechanical application of methods or standalone tools.

---

## 6. Research

### PhD Progress
**Doctor of Philosophy (PhD), Economics — In Progress**
Srinivas University
Doctoral research in Austrian economics, capital theory, and business cycles, with emphasis on investment dynamics, credit distortions, and decision-making under uncertainty.
Thesis (per the DCM1 research proposal, May 2026): *AI Investment Dynamics and Capital Structure Distortions Among NASDAQ-100 Firms: An Austrian Capital-Theoretic Evaluation*. Supersedes the earlier "Entrepreneurship, Time, and Economic Coordination" title still on the CV.
Supervisor: Dr V.B Hans, Research Professor, Institute of Management and Commerce, Srinivas University (per the DCM1 proposal; confirmed by Ashok 2026-10-04. The CV's "Prof. V. Basil Hans, Department of Economics Sciences" is superseded).
ORCID: 0009-0003-1163-1932 (https://orcid.org/0009-0003-1163-1932).

### Journal Articles (Publications — 4 total, all captured)

1. Ashok, M., & Hans, V. B. (2025). A Review of the Austrian Economic Paradigm. *World Journal of Economics, Business and Management*, 2(1), 27–30. https://wasrpublication.com/index.php/wjebm/article/view/132
   Published Jan 24, 2025. A review of the core principles of the Austrian school of economics, including subjectivism, entrepreneurship, market processes, and methodological foundations.

2. Ashok M. (2025). Austrian Economic Thought: A Brief Overview and Introduction to Various Aspects. *Kronika Journal*, 25(8). ISSN 0023-4923 (Scopus and UGC approved). https://doi.org/10.5281/zenodo.16888842
   Published Nov 1, 2025. An introductory overview of key ideas in Austrian economics, including subjectivism, market processes, entrepreneurship, and disequilibrium.
   `[Volume/issue and indexing added from Ashok's CV, 2026-10-04; page range still not captured]`

3. Ashok, M., & Hans, V. B. (2025). Intertemporal coordination mechanism: Austrian insights on market coordination through time. *International Journal of Management, Technology, and Social Sciences (IJMTS)*, 10(1). https://doi.org/10.5281/zenodo.15233720

4. Ashok, M., & Hans, V. B. (2025). Sustainable growth ideas by the Austrian School of Economics: A market-based approach to environmental sustainability. *Juni Khyat*, 15(1), Art. 03. ISSN 2278-4632 (UGC CARE List, Impact Factor 6.625). http://junikhyatjournal.in/no_1_Online_25/29_online_jan.pdf

### Conference Presentations (Projects — 3 total, complete)

1. **Austrian Insights: Markets, Innovation, and Disequilibrium** — Mar 2025. Presented at the International Conference on Innovation in Technology and Management (ICITM-2025), hosted by a higher-education institution. Examines Austrian perspectives on market processes, innovation, and disequilibrium dynamics.
2. **Austrian Microeconomic Foundations: Market Processes, Entrepreneurship, and the Dynamics of Disequilibrium** — Feb 2025. Paper presented at the 2nd International Conference on Applied Research in Engineering Sciences (ICARES-2025), hosted by Ramaiah Institute of Technology. Examines Austrian microeconomic foundations of market processes, entrepreneurship, and disequilibrium dynamics.
3. **Sustainable Growth Ideas from the Austrian Economics School** — Jan 2025. Conference paper presented at an ICSSR-sponsored international conference on Sustainable Development Goals, hosted by St Aloysius Deemed to be University. Examines sustainable growth through Austrian economics with emphasis on entrepreneurship, market processes, and institutional coordination.

### Honors & Awards
- All-India Rank 45 — ICAI Professional Education Examination-II, May 2003. Verified 2026-10-04 against the ICAI Rank Certificate ("PE-2 RANK.pdf", dated 29 July 2003: "FORTY FIFTH rank"). Issued by The Institute of Chartered Accountants of India. This is the Intermediate-level exam, not CA Final (Final was November 2004, passed; no rank on its marks statement). Ashok's CV says "2004", which is wrong.

---

## 7. Writing

Removed (user-directed). The `/writing` route, nav link and page component were a content-free placeholder ("New essays and notes are in progress. Check back soon.") and have been deleted rather than left live.

---

## Appendix: Education (full, 8 entries, LinkedIn order)

1. CFA Institute — Investments and Securities — 2011
2. Srinivas University — Doctor of Philosophy (PhD), Economics — In Progress (see Section 6)
3. The Institute of Chartered Accountants of India — Chartered Accountant, Accounting and Finance — 2001–2004
4. Jain (Deemed-to-be University), JAIN Online — Master of Arts (MA), Economics, Online — examined February 2024, degree conferred with Distinction 25 July 2024. Reg. No. 211VMAR00052 (corrected typo from a prior transcription of this file, which dropped a digit; re-verified directly against the certificate). Source: convocation certificate; delivery mode confirmed online ("JGI JAIN ONLINE" letterhead on his own exam answer sheets, e.g. Urban Economics essays) (Google Drive).
5. University of Mysore, Directorate of Outreach and Online Program — Master of Business Administration (MBA), Finance, Online — Admission July 2021, completion November 2023, First Class (CGPA 7.735 / 77.35%), convocation 18 January 2025. Register No. MBF21024. Source: official transcript and convocation certificate, which names the issuing body as the "Directorate of Outreach and Online Program" (Google Drive).
6. Annamalai University — Bachelor of Commerce (BCom), Distance Education — May 2002–May 2005. Source: year-by-year statements of marks (Google Drive); one Year 1 subject (Elements of Insurance) required a supplementary pass in Dec 2002.
7. SSMRV College (Sivananda Sarma Memorial R.V. College), Bengaluru — Pre-University Course, Commerce — 1st year Mar 1999 (Reg. No. 182, First Class, 472/600), 2nd year Apr–Jun 2000 (Reg. No. 145839, 500/600). Source: statements of marks (Google Drive). Corrects an earlier version of this file that labeled the stream "Accounting" — the actual PUC stream is Commerce, with Accountancy as one subject among several (English, Kannada/Hindi, Statistics, Economics, Business Studies, Accountancy).
8. The Hyderabad Public School Ramanthapur (HPS-R) — High School, CBSE, All India Secondary School Examination 1998, Roll No. 4101343 — PASS.

Note: the BCom (Annamalai University, 2002–2005 per LinkedIn) and MA (Jain, examined 2024) dates as recorded do not overlap or sequence oddly with the MBA (2021–2023) — this mirrors what the source records literally say and hasn't been reconciled further; flag if any of these need correcting.

**Site treatment:** an "Education" section on the Home page, below Qualifications, listing PhD, MA, MBA, CA, BCom, Pre-University and High School in reverse-chronological order (by completion/target date). The standalone CFA Institute entry is omitted here since it's already covered under Qualifications as "CFA Charterholder." Data in `src/data/education.js`.

## Appendix: Languages (4 total, per user-provided list; LinkedIn header said 5)

- English — Full professional proficiency
- Hindi — Limited working proficiency
- Kannada — Native or bilingual proficiency
- Tamil — Professional working proficiency

## Appendix: Contact / Links

- LinkedIn: linkedin.com/in/ashokm-ca-cfa
- Mannheim Capital: mannheimcapital.com
- CV download: `[MISSING — file/location]`
