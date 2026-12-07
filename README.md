# Zobaerio Technologies Limited — Corporate Website

The official international corporate website of **Zobaerio Technologies Limited** ("An International Technology & Engineering Company"), built as a pure static site: HTML + CSS + JavaScript, no build step and no framework.

## Structure

```
index.html       Homepage — hero, stats, products, ecosystem, upcoming, divisions, about, news, careers, contact
products.html    All 8 products with category + status filters
product.html     Product detail page (rendered from data.js via ?id=<slug>)
news.html        News & Insights listing with search + category filters
article.html     Article page (rendered from data.js via ?id=<slug>)
privacy.html     Privacy Policy
terms.html       Terms & Conditions
data.js          ★ Single content config (SITE_DATA) — products, news, stats, divisions, services, socials
app.js           Rendering + interactions (reads everything from data.js)
styles.css       Design system (deep navy cinematic theme)
assets/          Images (hero + product visuals)
sitemap.xml      SEO sitemap
robots.txt       Crawler rules
llms.txt         GEO / LLM summary of the company and products
```

## Editing content

All editable content lives in **`data.js`** — this is the interim content-management approach:

- **Products:** add/edit entries in `SITE_DATA.products` (name, tagline, category, status, URL, image, description, features). New products appear automatically on the homepage showcase (set `showcase: true`), the ecosystem section (set `ecosystem: true`), the products page, the footer and their own detail page at `product.html?id=<id>`.
- **News:** add entries to `SITE_DATA.news` (title, category, date, cover, excerpt, body paragraphs). They appear in the homepage preview, `news.html` and `article.html?id=<id>`.
- **Statistics:** edit `SITE_DATA.stats` (the hero glass panel values).
- **Divisions, services, socials, company info:** edit the matching arrays/objects in `data.js`.

Product statuses used honestly across the site: `Live`, `In Development`, `Upcoming`, `Experimental`. Upcoming products (NEXORA AI, SARA AI) are labelled as planned concepts.

## Run locally

```bash
cd zobaerio-technologies
python3 -m http.server 8000
# open http://localhost:8000
```

## Publishing (GitHub Pages)

1. The owner creates an empty public GitHub repo named **`zobaerio-Technologies-Limited`** under the `zobaerio` account.
2. Push all files in this folder to the repo's `main` branch.
3. In the repo: **Settings → Pages → Build and deployment → Source: Deploy from a branch → Branch: `main` / `(root)` → Save.**
4. The site goes live at `https://zobaerio.github.io/zobaerio-Technologies-Limited/`.
5. (Later) Point the custom domain at GitHub Pages and update the URLs in `index.html` (JSON-LD/OG), `sitemap.xml`, `robots.txt` and `llms.txt`.

## Phase 2 — real admin dashboard

This static build is **config-driven**: `data.js` acts as the content store, so every product, statistic and article already updates the public site dynamically from one place.

A full admin dashboard (login, forms, image uploads, database) requires a backend and is planned as **Phase 2** — the natural fit is **Supabase** (auth + Postgres + storage) or a similar CMS, with the public pages switched from `data.js` to API reads. No backend code is included in this phase, by design.

## Notes

- Design follows the approved corporate reference: dark navy cinematic theme, glass HQ + digital globe hero, glass statistics panel and a six-card product row.
- The hero/product images in `assets/` are AI-generated visuals created for this website.
- Statistics shown in the hero (8+ products, 50+ countries reach, 100K+ users, 100% commitment) are the company's display figures as specified by the owner and are editable in `data.js`.
