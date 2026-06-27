# vigorAyurveda — Brand Kit
**Version 2.0 · Hybrid Edition · 2025**
*"Ancient Wisdom. Modern Vitality."*

> Canva Brand Kit ID: **kAHMwkQthLI**

---

## 1. Brand Overview

| | |
|---|---|
| **Brand Name** | vigorAyurveda |
| **Category** | Ayurvedic Sexual Wellness Supplements |
| **Audience** | Men & women, 25–45, educated professionals |
| **Platforms** | Instagram, LinkedIn, product packaging, web |
| **Primary tagline** | "Rooted in Nature. Backed by Tradition." |
| **Secondary tagline** | "Ancient Wisdom. Modern Vitality." |
| **CTA tagline** | "Your Wellness, Personalised." |
| **Contact** | @VigorAyurveda · vigorayurveda@gmail.com |

---

## 2. Brand Essence

| Pillar | Description |
|---|---|
| **Authoritative** | Speak with the confidence of centuries of Ayurvedic wisdom — grounded, never preachy |
| **Intimate** | Sexual wellness is personal; communicate with warmth, respect, and zero stigma |
| **Empowering** | Every message invites the reader to take ownership of their vitality |
| **Precise** | Specific about ingredients, benefits, and outcomes — no vague wellness speak |

**Core essence words:** Strength · Protection · Natural Healing · Balance · Trust · Confidence · Wellness

---

## 3. Colour System

### 3.1 Primary Palette

| Name | Hex | CSS Token | RGB | CMYK (print) | Usage |
|---|---|---|---|---|---|
| **Herbal Olive** | `#2F4D34` | `--color-herbal-olive` | 47, 77, 52 | C72 M30 Y75 K55 | Primary brand colour — backgrounds, headers, shield |
| **Ayurvedic Gold** | `#C7A24A` | `--color-gold` | 199, 162, 74 | C10 M38 Y75 K5 | Premium accent — taglines, vein detail, CTA highlights |
| **Charcoal** | `#222222` | `--color-charcoal` | 34, 34, 34 | C0 M0 Y0 K87 | Primary body text |
| **Stone** | `#6B6B6B` | `--color-stone` | 107, 107, 107 | C0 M0 Y0 K58 | Secondary text, captions, UI labels |
| **Sand** | `#F2F2EB` | `--color-sand` | 242, 242, 235 | C2 M1 Y5 K2 | Primary background / parchment |

### 3.2 Extended Palette

| Name | Hex | CSS Token | RGB | Usage |
|---|---|---|---|---|
| **Deep Forest** | `#2C4A2E` | `--color-deep-forest` | 44, 74, 46 | Dark mode, packaging, rich backgrounds |
| **Dark Gold** | `#B8860B` | `--color-dark-gold` | 184, 134, 11 | Fine print details, decorative rules, gold on dark |
| **Pale Sage** | `#E8EDE8` | `--color-pale-sage` | 232, 237, 232 | Light tint backgrounds, icon fills |
| **Parchment** | `#F7F3EC` | `--color-parchment` | 247, 243, 236 | Document / paper backgrounds |
| **White** | `#FFFFFF` | `--color-white` | 255, 255, 255 | Reversed logo, text on dark |

> **All values in `src/brand-tokens.css` as CSS custom properties — always reference tokens, never hardcode hex values in code.**

### 3.3 Colour Pairing Rules

| Combination | Use |
|---|---|
| Herbal Olive + Sand | All core brand materials — primary pairing |
| White + Herbal Olive | Reversed logo, text on dark backgrounds |
| Ayurvedic Gold on Olive | Premium CTAs, taglines, accent details — use sparingly |
| Olive on Gold | Gold background variant for packaging |
| Charcoal on Sand | All body copy and informational text |
| Stone | UI dividers, labels, secondary metadata |

> **Rule:** Never use Ayurvedic Gold as a primary background — it is an accent only. Never introduce colours outside this palette without explicit brand approval.

### 3.4 Colour Accessibility (WCAG 2.1)

| Combination | Contrast Ratio | Level |
|---|---|---|
| Charcoal on Sand | 12.6 : 1 | AAA ✅ |
| Herbal Olive on Sand | 7.2 : 1 | AAA ✅ |
| Sand on Herbal Olive | 7.2 : 1 | AAA ✅ |
| Charcoal on Pale Sage | 11.9 : 1 | AAA ✅ |
| White on Herbal Olive | 7.2 : 1 | AAA ✅ |
| Gold on Herbal Olive | 3.1 : 1 | AA Large ✅ |
| Stone on Sand | 4.5 : 1 | AA ✅ |

---

## 4. Typography

### 4.1 Typefaces

| Role | Family | Source | Weights |
|---|---|---|---|
| **Display** | Lora | Google Fonts | Regular (400), Italic (400i) |
| **UI / Body** | Poppins | Google Fonts | Light (300), Regular (400), Medium (500), Bold (700) |

```
https://fonts.googleapis.com/css2?family=Lora:ital@0;1&family=Poppins:wght@300;400;500;700&display=swap
```

CSS tokens: `--font-display` (Lora) · `--font-ui` (Poppins)

### 4.2 Wordmark Rule

> **"Vigor"** is always set in **Poppins Bold (700)**
> **"Ayurveda"** is always set in **Poppins Light (300)**
> Never swap weights. Never use a single weight for both words.

### 4.3 Display Type — Lora

| Role | Print size | Web size / Token | Weight | Usage |
|---|---|---|---|---|
| Display / Headline | 28–48pt | 3rem–3rem / `--text-4xl` | Regular | Campaign titles, cover text, editorial headers |
| Subheading | 18–24pt | 2rem / `--text-3xl` | Regular | Section titles, product names |
| Pull Quote | 14–16pt | 1.125rem / `--text-lg` | Italic | Testimonials, brand statements, social quotes |

### 4.4 UI Type — Poppins

| Role | Print size | Web size / Token | Weight | Usage |
|---|---|---|---|---|
| Wordmark "Vigor" | Any | Any | **Bold (700)** | Always paired with Light "Ayurveda" |
| Wordmark "Ayurveda" | Same | Same | Light (300) | Colour: Gold on dark, Olive on light |
| Body Copy | 8–11pt | 0.875rem / `--text-base` | Light (300) | Descriptions, articles, educational content |
| UI / Caption | 6–8pt | 0.75rem / `--text-sm` | Light (300) | Labels, captions, metadata, tags |
| CTA / Bold Callout | 9–12pt | 1rem / `--text-md` | Bold (700) | Buttons, key stats, product highlights |
| Spaced Label | 6–8pt | 0.625rem / `--text-xs` | Light, +0.12em tracking | Section identifiers, ALL CAPS category labels |

### 4.5 Type Hierarchy — In Context

```
Reclaim Your Vitality, Naturally          ← Lora Regular 22pt, Herbal Olive
Ayurvedic Sexual Wellness for Men & Women ← Lora Italic 11.5pt, Herbal Olive
Body paragraph text goes here in Poppins  ← Poppins Light 8.5pt, Charcoal
CONSULT NOW · VIGORAYURVEDA@GMAIL.COM     ← Poppins Bold 7.5pt, Dark Gold, +1.5pt tracking
```

---

## 5. Logo System

### 5.1 Mark Description

- **Form**: Shield outline with rounded top corners, symmetric tapered point at base
- **Interior**: Single large leaf centred inside shield, with short stem below
- **Detail**: Thin diagonal gold vein through the leaf at 45°
- **Wordmark**: "Vigor" Poppins Bold + "Ayurveda" Poppins Light, same point size
- **Decoration**: Gold rule lines flanking the tagline beneath the wordmark

### 5.2 Logo Variants

| Variant | Background | Shield | Wordmark | Tagline |
|---|---|---|---|---|
| **Primary** | Sand / White | Herbal Olive | Olive + Olive | Stone |
| **Reversed** | Herbal Olive | White | White + Gold | White 55% opacity |
| **Gold** | Ayurvedic Gold | White | White + White | White 70% opacity |
| **Avatar — Olive** | Olive circle | White leaf (no wordmark) | — | — |
| **Avatar — Gold** | Gold circle | White leaf (no wordmark) | — | — |
| **Avatar — White** | White circle + Stone ring | Olive leaf (no wordmark) | — | — |

### 5.3 Size Reference

| Context | Minimum Size |
|---|---|
| Social profile avatar | 48px |
| App icon / favicon | 32px |
| Website navbar | 120px wide (full logo) |
| Email header | 180px wide |
| Print — business card | 20mm wide |
| Print — packaging | 30mm wide |
| Minimum digital (any) | 20px mark height |
| Minimum print (any) | 8mm mark height |

**Clear space rule:** maintain padding equal to the full shield width on all four sides.

### 5.4 Logo Don'ts

- Do not stretch, skew, or rotate the mark
- Do not place the Primary (olive) logo on any non-white / non-sand background
- Do not separate the wordmark from the shield icon
- Do not place on a busy photographic background without a dark overlay
- Do not recolour outside the six approved variants
- Do not add drop shadows, glows, or bevels
- Do not recreate the wordmark in any typeface other than Poppins Bold + Light

---

## 6. Iconography

**Style:** Line / outline only. Never filled silhouettes in standalone use.
**Stroke weight:** 1–1.5px at standard sizes (scale proportionally)
**Base grid:** 24×24px digital
**Minimum size:** 16px digital · 6mm print

| Icon | Name | Primary Use |
|---|---|---|
| 🌿 Leaf outline | Natural | Botanical content, herb features |
| 🛡 Shield + check | Protection | Safety, trust, quality claims |
| 🧍 Figure arms raised | Vitality | Energy, performance, lifestyle content |
| ⚗️ Mortar & pestle | Ayurvedic | Traditional formulation content |
| 〰️ Wave / lotus | Balance | Dosha content, mind-body wellbeing |
| 🌱 Sprouting seed | Purity | Ingredient sourcing content |
| ♥ Pulse line | Energy | Stamina, recovery content |
| 💧 Water drop | Wellness | Hydration, holistic health |

**Icon enclosure (digital UI):** Place inside a Pale Sage circle (`#E8EDE8`) with a 0.4pt Herbal Olive ring for app / avatar use.

**Approved icon colours:**
- Herbal Olive on light backgrounds (default)
- White on dark backgrounds
- Ayurvedic Gold for premium / highlight contexts only

---

## 7. Design Elements

### 7.1 Geometric Ornaments

| Element | Use |
|---|---|
| **Mandala ring** (concentric circles + tick marks) | Hero sections, cover backgrounds, avatar decoration |
| **Solar burst** (radiating gold lines) | Premium product callouts, launch announcements |
| **Corner brackets** (L-shaped) | Framing quotes, product cards, editorial layouts |
| **Diamond grid** (45° rotated squares) | Texture, background pattern |
| **Dot grid** (opacity 4–8%) | Subtle background texture |

### 7.2 Line Separators

| Style | Use |
|---|---|
| Fine rule (0.4pt Herbal Olive) | General section dividers |
| Double rule (0.5pt + 0.2pt Herbal Olive) | Premium / editorial sections |
| Ornamental (line + centre gold diamond) | Feature headings, pull quotes |
| Dotted rule (1pt Stone, 5pt gap) | Secondary / supporting content |
| Gold flanking rules | Tagline decoration (either side of tagline text) |

### 7.3 Background Treatments

| Name | Value | Use |
|---|---|---|
| Parchment | `#F2F2EB` | Standard post / web background |
| Dotted Parchment | `#F2F2EB` + dot grid overlay | Editorial, long-form content |
| Sage Wash | `#E8EDE8` | Light-mode card backgrounds |
| Forest Dark | `#2F4D34` + dot grid overlay | Dark posts, packaging, premium |

---

## 8. Photography & Imagery

**Tone:** Natural, diffused light — golden hour or overcast daylight. Warm tones biased towards amber and mellow green. Botanical and herbal textures as primary subjects. Human elements: authentic Ayurvedic contexts (mortar & pestle, brass vessels, hands working with herbs).

**Avoid:** harsh studio flash, white seamless backgrounds, clinical aesthetics, stock-photo generic wellness imagery.

**Overlay treatment:** When placing text over photography, apply a semi-transparent Herbal Olive overlay at **40–60% opacity** to ensure legibility and brand cohesion.

---

## 9. Instagram Content System

### 9.1 Content Mix

| Pillar | Share | Content Type |
|---|---|---|
| **Education** | 40% | Herb profiles, doshas, Ayurvedic Q&A, ingredient explainers, seasonal health rituals |
| **Product** | 30% | Supplement showcases, ingredient spotlights, packaging, new launches |
| **Community** | 20% | Testimonials (compliant), transformations, audience questions, polls |
| **Culture** | 10% | Seasonal rituals, brand story, philosophy, behind the scenes |

### 9.2 Post Layout Templates

| Template | Structure | Use |
|---|---|---|
| **Card — Dark** | Olive gradient bg · Logo top-left · Bold white headline · Gold italic accent word · Subtext · Numbered pill rows | Educational / list posts |
| **Card — Light** | Sand bg · Centred logo · Large headline · Gold CTA button · Disclaimer · Hashtag row | CTA / engagement posts |
| **Editorial** | Split panel (Olive left / Sand right) · Hero headline · Body copy | Announcement / campaign |
| **Quote** | Olive bg + mandala ornament · Lora Italic pull quote · Gold rule lines | Brand voice / testimonials |

### 9.3 Feed Aesthetic

- **Grid pattern:** Alternate warm-toned botanical close-ups with typographic / branded tiles
- **Tile ratios:** 1:1 square (feed), 4:5 portrait (primary content), 9:16 (Reels / Stories)
- **Colour balance:** ≥60% of any 9-post grid should feature Herbal Olive or Sand tones

### 9.4 Engagement Mechanics

- **"Comment DOSHA"** → DM dosha quiz + starter guide (proven high-comment trigger)
- **"Save this post"** → Use on educational carousels with numbered lists
- **Myth-busting hooks** → "X ≠ Y" format consistently outperforms straightforward posts

### 9.5 Approved Hashtags

**Brand owned:**
`#vigorAyurveda` `#RootedInNature` `#AncientWisdomModernVitality`

**Topical — Ayurveda:**
`#AyurvedicWellness` `#AncientWisdom` `#AyurvedaForAll` `#AyurvedaForMen` `#AyurvedaForWomen` `#Ojas` `#Pitta` `#Vata` `#Kapha`

**Topical — Wellness:**
`#SexualWellness` `#NaturalVitality` `#HolisticHealth` `#MensHealth` `#WomensWellness`

**Ingredient discovery:**
`#Shilajit` `#Ashwagandha` `#Triphala` `#Brahmi` `#Turmeric`

---

## 10. Copywriting & Voice

### 10.1 Voice Pillars in Practice

| Pillar | What it means | On-brand example |
|---|---|---|
| **Authoritative** | Back claims with tradition and, where available, research. Never hedge; never overclaim. | "Shilajit rebuilds Ojas — your core life energy in Ayurvedic tradition." |
| **Intimate** | Write as if speaking to one person. Sexual wellness is personal. No locker-room tone, no clinical coldness. | "Your wellness journey is entirely your own." |
| **Empowering** | The reader is capable of taking charge of their wellbeing. Position vigorAyurveda as their informed guide, not a crutch. | "When you understand your dosha, you can choose with confidence." |
| **Precise** | Name the herb. Name the dosha. Give the mechanism. "Supports energy" is lazy. | "500mg Ashwagandha KSM-66® per capsule — standardised to 5% withanolides." |

### 10.2 Sentence Structure

1. **Lead with the hook** — surprising fact, myth bust, or bold claim
2. **Follow with Ayurvedic framing** — the tradition behind it
3. **Close with a specific CTA** — action-oriented, never generic

### 10.3 Language Guide

| ✅ Use | ❌ Avoid |
|---|---|
| Vitality | Cure |
| Reclaim | Magic |
| Ancient | Instant |
| Balanced | Secret |
| Natural | Scam |
| Personalised | Guaranteed |
| Potency | Pill |
| Holistic | Fix |
| Rooted, grounded | Superfood |
| Time-tested | Miracle |
| Nourish, restore | Detox (without context) |

### 10.4 Required Disclaimer

> *Educational content. Not medical advice. Results vary. Consult a qualified Ayurvedic practitioner.*

This disclaimer (or equivalent) is **required** on all health-related posts, packaging, and web pages.

---

## 11. Brand Compliance Checklist

Before publishing any brand touchpoint, confirm:

- [ ] Colours are from the approved palette — CSS variables used in code, not hardcoded hex
- [ ] Typography uses only Lora (display) and Poppins (UI)
- [ ] Wordmark weight contrast is preserved: Vigor = Bold (700), Ayurveda = Light (300)
- [ ] Logo clear space is observed (shield-width on all sides)
- [ ] Logo variant is appropriate for the background
- [ ] Icons are line/outline style only — no filled silhouettes
- [ ] Copy avoids restricted language (Section 10.3)
- [ ] Photography follows tone guidelines (Section 8)
- [ ] Hashtags are from approved sets (Section 9.5)
- [ ] Health claims are evidence-based and include the required disclaimer (Section 10.4)

---

## 12. File & Asset Reference

| Asset | Format | Notes |
|---|---|---|
| Brand Kit (this document) | `.md` | Source of truth for all brand decisions |
| Design Philosophy | [`brand/DESIGN_PHILOSOPHY.md`](DESIGN_PHILOSOPHY.md) | Creative brief — Verdant Sovereignty |
| CSS Design Tokens | [`src/brand-tokens.css`](../src/brand-tokens.css) | All colours, type, spacing as CSS vars |
| Logo — Primary | `.svg` / `.png` | Olive on transparent |
| Logo — Reversed | `.svg` / `.png` | White + Gold on transparent |
| Logo — Avatar | `.png` (circle crop) | 1000×1000px minimum |
| Colour Swatches | `.ase` / `.css` | See Section 3 or `brand-tokens.css` |
| Canva Brand Kit | Canva ID `kAHMwkQthLI` | Linked to all Canva designs |

---

*vigorAyurveda Brand Kit · v2.0 · Confidential*
*Contact: vigorayurveda@gmail.com · @VigorAyurveda*
