# Stockline / OCR

Reliable Catalog OCR → Inventory SKU Mapper for hardware, parts, and wholesale teams.

## Run locally

```bash
npm install
npm run dev
```

Open `http://127.0.0.1:3106`.

## MVP behavior

- Upload/drop a PDF or image. Parsing is deterministic and local: the filename selects one of three seeded catalogs and returns mock rows.
- Review rows with confidence scores, price-format checks, and suspicious-SKU flags. Approve, inspect, edit, or reject rows.
- Export a Sheets-ready CSV. Batch history is local seed data.

No paid OCR APIs, secrets, accounting integrations, or external persistence are used.
