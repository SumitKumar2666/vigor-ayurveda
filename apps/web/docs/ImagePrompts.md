# Image Generation Prompts

## Canva AI Prompt (Hero & Banner Images)

**Prompt:**
```
Create a high‑resolution, vibrant lifestyle photograph for a modern Ayurvedic supplement brand called **VigorAyurveda**. The scene should feature a clean, natural setting with a wooden table, a few Ayurvedic herbs (Ashwagandha, Shilajit, Gokshura) arranged artfully, and a sleek bottle of the supplement in the foreground. Use soft natural lighting, shallow depth of field, and a warm colour palette (soft oranges, greens, and earth tones). The composition should be suitable for a website hero banner (1200 × 600 px) and a shop page banner (1200 × 400 px).
```

## Gemini Prompt (Logo Image)

**Prompt:**
```
Design a minimalist, flat‑style logo for **VigorAyurveda**. The logo should combine a simple leaf or herb silhouette with a modern, sans‑serif wordmark. Use a primary colour of emerald green (`#10B981`) and a secondary accent of warm orange (`#F97316`). Provide the logo as a transparent PNG, 200 × 200 px, suitable for placement in the navigation bar.
```

---

### Where to Place the Generated Images

Create a folder inside the web project to store static assets:

```
apps/web/public/assets/images/
```

Place the images with the following filenames:

| Image | Suggested filename | Usage |
|-------|--------------------|-------|
| Hero image (home page) | `hero.jpg` | `apps/web/src/routes/Home.tsx` |
| Shop banner image | `shop-banner.jpg` | `apps/web/src/routes/Shop.tsx` |
| Logo (navbar) | `logo.png` | `apps/web/src/components/Navbar.tsx` |

Update the source code to reference the local files, e.g.:

```tsx
<img src="/assets/images/hero.jpg" alt="Hero" />
```

For now you can add placeholder files (empty images) with the same names so the app builds without external URLs.

---

### Placeholder Files (Optional)

If you need quick placeholders, you can generate blank images of the correct size using any image editor and save them with the filenames above in the `public/assets/images/` directory.
