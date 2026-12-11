# The Florida Hamlets HOA — React + Tailwind Prototype

Frontend-only interactive UI/UX prototype for **The Florida Hamlets Homeowners Association** (`thefloridahamlets.com`), built for client design review prior to WordPress implementation.

## Quick Start

```bash
npm install
npm run dev
```

Build for production preview:

```bash
npm run build
```

## What Is Included

- **Two Complete UI/UX Design Versions** (switchable in the top Prototype Control Bar):
  - **Version A — Warm Editorial**: Generous whitespace, editorial hierarchy, and community storytelling.
  - **Version B — Structured Community Portal**: Compact layout grids, quick-action tiles, and dashboard-oriented density.
- **Public Pages:** Home (`/`), About (`/about`), News & Announcements (`/news`), Resources (`/resources`), Pay Dues (`/dues`), Contact (`/contact`).
- **Auth & Access States:** Invite-only Sign In (`/login`), Forgot Password (`/forgot-password`), Invitation Password Setup (`/invite`), and Unauthorized / Inactive states (`/unauthorized`).
- **Protected Finances:** `/finances` (Budgets, Profit & Loss Statements, Balance Sheets, Reserves).
- **Resident Portal:** `/portal` (Dashboard, My Ledger with all 5 balance scenarios, ARC Forms, Pay Dues & Fines).
- **Board / Admin Demo:** `/admin-demo` (Overview, 51 Homes/Lots, Residents, Ledger, ARC Forms, Financial PDFs, Public Content & Resources, Payment Settings).

## Documentation

- [Asset Inventory](docs/asset-inventory.md)
- [Asset Gaps](docs/asset-gaps.md)
- [Content Assumptions](docs/content-assumptions.md)
- [Prototype Review Guide](docs/prototype-review-guide.md)
