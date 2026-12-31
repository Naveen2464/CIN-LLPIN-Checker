# CIN & LLPIN Checker

A client-side React + TypeScript + Vite web application for validating the **format and structure** of Indian Corporate Identity Numbers (**CIN**) and Limited Liability Partnership Identification Numbers (**LLPIN**).

> **Important Disclaimer:** This tool performs **format and structural validation only**. It does **not** connect to the Ministry of Corporate Affairs (MCA) database and does not verify whether a company or LLP is actively registered.

## Features

- **Bulk Mixed Input:** Paste CINs and LLPINs (one per line) with automatic trimming, uppercase normalization, and empty-line handling.
- **Separate CIN & LLPIN Validators:**
  - **CIN (21 characters):** Validates listing status (`L`/`U`), 5-digit NIC numeric format, MCA State/UT codes (including `CG`, `CT`, `OD`, `OR`, `UK`, `UT`, `TS`, `TG`, `DN`, `DD`, `LA`, etc.), 4-digit incorporation year (`<= currentYear`), 3-letter company classification (`PTC`, `PLC`, `GOI`, `SGC`, `NPL`, `GAP`, `GAT`, `ULL`, `ULT`, `FTC`, `FLC`, plus `OPC` tracked separately), and 6-digit ROC registration number.
  - **LLPIN (`AAA-1234`):** Validates the `^[A-Z]{3}-[0-9]{4}$` format and reports missing hyphens or invalid segments without fabricating company-specific fields.
- **Specific Error Diagnostics & Segment Breakdown:** Click any result row to inspect each segment of the identifier.
- **Workflow Utilities:** Summary cards, duplicate detection & one-click deduplication, search, status/entity filters, copy single/all results, and RFC-4180 CSV export.

## Local Development

```bash
npm install
npm run dev
```

## Testing & Production Build

```bash
npm test
npm run build
```

## Deploying to Vercel

1. Push this repository to a public GitHub repository.
2. Import the repository in [Vercel](https://vercel.com/new).
3. Keep the default Vite preset (`Build Command: npm run build`, `Output Directory: dist`).
4. Click **Deploy**.
