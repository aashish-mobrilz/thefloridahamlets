# Prototype Review Guide — The Florida Hamlets HOA

## How to Run Locally
```bash
npm install
npm run dev
```

## Switching Between Design Versions (Version A vs. Version B)
Use the **Prototype Control Bar** pinned at the top of the screen:
- **Version A — Warm Editorial:** Generous whitespace, editorial typography hierarchy, warm card framing, and calm community storytelling.
- **Version B — Structured Portal:** Compact grid panels, dashboard-first data density, clear action toolbars, and structured task grouping.

Both versions share the exact same routes, brand assets, `Playfair Display` + `Source Sans 3` typography, confirmed HOA facts, and `Designed and Developed by MOBRILZ.com` footer credit.

## Previewing Roles & Access States
Use the **Demo Role Switcher** in the Prototype Control Bar (or sign in via `/login`):
- **Public Visitor (Logged Out):** Browse Home, About, News, Resources, Pay Dues, Contact, and see the protected sign-in prompt on `/finances` and `/portal`.
- **Resident (Demo):** Switch between 5+ resident scenarios (Unpaid `$310.55`, Partial `$110.55`, Paid `$0.00`, Overpayment Credit `-$50.00`, Late Fee + Fine `$385.55`, or Inactive Account) to inspect Dashboard, My Ledger, ARC Forms, Pay Dues & Fines, and Private Finances.
- **Board / Admin Demo (`/admin-demo`):** Preview all 9 WordPress Admin workflow concepts: Overview, Homes/Lots (51), Residents, Ledger Administration, ARC Administration, Financial Documents, Public Content & Resources, and Payment Settings.

## Auth & Edge States to Review
- `/login` — Invite-only resident sign-in (no public registration)
- `/forgot-password` — Reset request confirmation + invalid email error demo
- `/invite` — First-time invitation password setup + expired invitation toggle
- `/unauthorized` — Visitor, Inactive Resident, and Insufficient Role demonstrations
