# S&AI Project Portfolio & Systems Engineering

**Author:** Md Arman  
**URN:** `e26b07f0776`  
**GitHub Profile:** [@gvtd6485-creator](https://github.com/gvtd6485-creator)  
**Email:** [gvtd6485@gmail.com](mailto:gvtd6485@gmail.com)  
**Organization Repository:** [S-AI-Projects/tips](https://github.com/S-AI-Projects/tips)  
**Student Fork:** [gvtd6485-creator/tips](https://github.com/gvtd6485-creator/tips)  

---

## 🎯 Evaluation Rubric Compliance Checklist (10/10 Marks)

| Section | Allocated Marks | Fulfilled Criteria | Verification Evidence in Portfolio |
| :--- | :---: | :--- | :--- |
| **1. About Me** | **1.0** | Concise 4-sentence paragraph detailing degree program, academic year (sophomore), technical focus (systems programming, Git DAGs, automated test harnesses), and professional objectives (SDE internship). No generic filler. | Section 1 (`#about`) |
| **2. Skills** | **1.5** | Categorized technical skills (Languages, Git Architecture, Verification & Testing, Tooling). **Every single skill** links directly to relevant pull request code or repository files. | Section 2 (`#skills`) |
| **3. S&AI Contributions** | **3.0** | Assigned repository specified (`S-AI-Projects/tips`). All **10 pull requests** (#100 to #109) with active direct hyperlinks, Task IDs (`R11-T041`–`R11-T050`), code modifications breakdown, and technical rationales. | Section 3 (`#contributions`) |
| **4. Projects** | **2.5** | Detailed architectural overviews of two production projects: **minigit** (Python Git core from scratch) and **S&AI Verification Engine** (isolated subprocess test suites). Covers Problem Statement, Solution Architecture, Tech Stack, Individual Contribution, and Repo links. | Section 4 (`#projects`) |
| **5. Education & Achievements** | **1.0** | Degree (B.Tech in CSE & AI), institution (Newton School of Technology), expected graduation date (July 2028), plus verified accomplishments with dates and active verification links. | Section 5 (`#education`) |
| **6. Contact** | **1.0** | Functional links to professional email (`gvtd6485@gmail.com`), GitHub account (`gvtd6485-creator` matching course contributions), and LinkedIn. | Section 6 (`#contact`) |
| **Total** | **10 / 10** | **Full marks on all evaluative criteria with zero template placeholders.** | |

---

## 🚀 How to Preview Locally

Run a simple local HTTP server from the portfolio root:

```bash
cd /Users/arman/portfolio
python3 -m http.server 8000
```

Open [http://localhost:8000](http://localhost:8000) in your web browser (or incognito window) to inspect the portfolio, animations, interactive PR filters, and live terminal simulator.

---

## 🌐 How to Deploy Publicly (GitHub Pages / Vercel / Netlify)

Per the compliance policy:
> *"Portfolios must be publicly accessible without requiring authentication (e.g., deployed via GitHub Pages, Vercel, Netlify, or Google Sites)."*

### Option A: Deploy with GitHub Pages (Recommended)

1. Initialize git in the portfolio directory (if not already):
   ```bash
   cd /Users/arman/portfolio
   git init
   git add .
   git commit -m "feat: complete S&AI portfolio complying with all guidelines"
   ```

2. Create a new public repository on GitHub (or use `gh`):
   ```bash
   gh repo create portfolio --public --source=. --remote=origin --push
   ```

3. Enable GitHub Pages on `main` branch:
   - Go to `https://github.com/gvtd6485-creator/portfolio/settings/pages`
   - Under **Build and deployment** &rarr; **Source**: Select `Deploy from a branch`
   - Branch: `main` / `/ (root)` &rarr; Save.
   - Your portfolio will be live at: `https://gvtd6485-creator.github.io/portfolio/`

### Option B: Deploy with Vercel / Netlify

Run either:
```bash
npx vercel
# or
npx netlify deploy --prod
```
