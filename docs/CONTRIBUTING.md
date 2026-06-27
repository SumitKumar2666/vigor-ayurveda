# Contributing to vigorAyurveda

Thank you for contributing. This document covers everything you need to keep the codebase and brand consistent.

---

## 1. Brand Compliance — Read First

**Before opening a PR that touches any user-facing output** — UI, copy, imagery, tokens, templates — read [`brand/BRANDKIT.md`](../brand/BRANDKIT.md) in full.

### Non-negotiables

| Rule | Detail |
|---|---|
| Colours | Only use hex values from Section 3 of BRANDKIT.md — no off-palette colours |
| Typography | Lora (display) and Poppins (UI) only — no other typefaces |
| Wordmark weights | "Vigor" = Poppins Bold 700, "Ayurveda" = Poppins Light 300 — never altered |
| Logo clear space | Shield-width clearance on all sides — never violated |
| Brand tokens | All colour, type, and spacing values must reference `src/brand-tokens.css` vars |
| Restricted language | Do not use words listed in BRANDKIT.md Section 9.3 in any user-facing copy |
| Health claims | All claims must be evidence-based; no "cure", "guaranteed", or "miracle" |

---

## 2. Branching Strategy

| Branch | Purpose | Protection |
|---|---|---|
| `main` | Production — what's live | Protected: requires PR + review, no direct push |
| `dev` | Integration — staging environment | Protected: requires PR, no direct push |
| `feature/xxx` | New functionality | Branch off `dev`; merge back to `dev` |
| `fix/xxx` | Bug fixes | Branch off `dev`; merge back to `dev` |
| `brand/xxx` | Brand assets, tokens, copy | Branch off `dev`; merge back to `dev` |
| `docs/xxx` | Documentation only | Branch off `dev`; merge back to `dev` |

**Rule**: Never branch off `main` except for hotfixes. Always target `dev` with your PR.

---

## 3. Conventional Commits

All commit messages must follow the [Conventional Commits](https://www.conventionalcommits.org/) format:

```
<type>(<scope>): <short description>

[optional body]

[optional footer]
```

### Types

| Type | When to use | vigorAyurveda example |
|---|---|---|
| `feat` | New feature or capability | `feat(web): add dosha quiz component` |
| `fix` | Bug fix | `fix(api): correct order total calculation` |
| `brand` | Brand asset, token, or copy change | `brand(tokens): add dark mode CSS vars` |
| `content` | Content, copy, or media | `content(instagram): add July caption templates` |
| `docs` | Documentation only | `docs(roadmap): update Phase 2 milestones` |
| `style` | Formatting, whitespace — no logic change | `style(web): format ProductCard component` |
| `refactor` | Code restructure — no behaviour change | `refactor(api): extract payment service` |
| `chore` | Tooling, dependencies, CI | `chore(ci): update Node.js to v20` |

### Rules

- Use the **imperative mood** in the short description: "add", "fix", "update" — not "added", "fixes"
- Keep the short description under **72 characters**
- Reference issue numbers in the footer: `Closes #12`

---

## 4. Pull Request Process

### Step 1 — Branch

```bash
git checkout dev
git pull origin dev
git checkout -b feature/your-feature-name
```

### Step 2 — Develop & Test

```bash
pnpm install
pnpm dev         # start all services
pnpm lint        # must pass
pnpm build       # must pass
```

### Step 3 — Brand Compliance Check

Before raising a PR, answer these:

- [ ] Have I read BRANDKIT.md?
- [ ] Do all colours reference `--color-*` CSS variables?
- [ ] Is typography limited to Lora and Poppins?
- [ ] Are any health claims evidence-based?
- [ ] Does the PR avoid restricted vocabulary?

### Step 4 — PR Description

Use this template when creating your PR:

```markdown
## What this changes
<!-- 1-3 bullet points -->

## Why
<!-- Context, issue reference -->

## Brand compliance
- [ ] Colours: uses CSS vars from src/brand-tokens.css
- [ ] Typography: Lora + Poppins only
- [ ] Copy: reviewed against BRANDKIT.md Section 9

## Testing
<!-- How to verify this works -->
```

### Step 5 — Review

- All PRs require review by **@SumitKumar2666**
- Brand-touching PRs (UI, copy, tokens) require the brand compliance checklist ticked
- PRs are merged via **squash merge** to keep history clean

---

## 5. File Naming Conventions

| Asset type | Convention | Example |
|---|---|---|
| React components | PascalCase | `ProductCard.tsx` |
| Hooks | camelCase, `use` prefix | `useCart.ts` |
| Utilities | camelCase | `formatPrice.ts` |
| CSS modules | camelCase | `productCard.module.css` |
| API modules | camelCase | `products.service.ts` |
| Brand docs | UPPER_SNAKE_CASE | `BRANDKIT.md` |
| Config files | kebab-case | `brand-tokens.css` |
| Image assets | kebab-case | `hero-botanical.jpg` |
| Canva exports | `[type]-[variant]-[size]` | `logo-reversed-512.png` |

---

## 6. Development Setup

```bash
# Clone
git clone git@github.com:SumitKumar2666/vigor-ayurveda.git
cd vigor-ayurveda

# Install
pnpm install

# Start MongoDB
docker-compose up -d mongodb

# Start all services
pnpm dev
```

See the root [README.md](../README.md) for full environment variable setup.

---

## Questions?

Open an issue or reach out at **vigorayurveda@gmail.com**.
