# Ruidian Vision site (design draft)

Draft site for 苏州市睿点视觉科技有限公司, built from their 2025 company deck. Not published; every page carries `noindex`.
Task and plan: `~/mira/tasks/ruidian-collab/website/README.md`.

- Plain Astro 6, Node 22. `npm run build`, `npm run preview` (http://127.0.0.1:4332/).
- Pages: `/zh/` and `/en/`, each with home, boards, 3D targets, calibration rooms, about, calibration examples, contact.
- Design plan (v2, catalogue direction and the rules against generic copy and layout): `~/mira/docs/plans/ruidian-collab/website/README.md`.
- All copy and product data, both languages: `src/data/site.ts`.
- Photos in `src/assets/photos/` are the deck PDF's embedded originals (`pdfimages`), 85 of them; logo and WeChat QR in `src/assets/` come from the deck too. Placeholders until Ruidian sends camera originals. `Gallery.astro` lays them out as a justified grid at native aspect ratio.
- The only web font is Archivo (Latin, self-hosted through npm); Chinese uses system fonts. No outside scripts or hosts.

Before anything goes live: Ruidian signs off all copy and accuracy figures, confirms the board calibration examples are really shipped, supplies photo originals and a vector logo, confirms the WeChat QR is current, confirms photo ownership, and consents to each customer-site photo. Customer names, customer logos and customer-marked boards from the deck are left out.
