# The Florida Hamlets HOA — React + Tailwind Prototype Implementation Plan

**Project:** The Florida Hamlets HOA Website & Individual Resident Portal  
**Reference domain:** [thefloridahamlets.com](https://thefloridahamlets.com/)  
**Prototype technology:** React.js + Tailwind CSS  
**Prototype type:** Frontend-only, interactive UI/UX prototype  
**Next step after approval:** Re-implement the approved design and agreed workflows in WordPress

---

## 1. Purpose of This Plan

Build a complete, clickable React and Tailwind CSS prototype for The Florida Hamlets Homeowners Association, based on the approved Statement of Work (SOW), project requirements, and the client design-and-approval checklist.

The prototype must allow the client to review **two distinct, complete UI/UX design versions**. Each version must cover every public-facing page, protected resident-facing screen, and Board/Admin workflow specified in the SOW. The two versions must use the same approved information architecture, content, functionality, assets, and typography; the visual presentation and layout treatment may differ.

The prototype is a design-validation deliverable. It is not the production website and must not be represented as a functioning HOA management system. After the client selects a design and approves all screens, the approved experience will be used as the reference for the subsequent WordPress implementation.

## 2. Project Objectives

1. Replace the previous website/temporary placeholder experience with a clear, professional, mobile-responsive community website design.
2. Present accurate information about The Florida Hamlets, a 51-home community established in 2001.
3. Make community announcements, governing documents, forms, dues information, and Board contact details easy to find.
4. Demonstrate the invite-only resident experience, including the resident dashboard, personal ledger, ARC records, private financial documents, and dues/fines payment options.
5. Demonstrate the Board's management workflows for residents, homes/lots, ledger entries, ARC records, financial PDFs, public documents, and announcements.
6. Produce two complete visual design alternatives for client comparison and approval.
7. Reuse the existing website's branding, assets, font family, visual language, and content wherever available. Do not introduce an unrelated visual identity.
8. Keep typography consistent throughout the entire prototype, including public pages, authentication screens, resident portal, and admin screens.

## 3. Scope: React Prototype Only

### Included

- React.js frontend implementation.
- Tailwind CSS styling and responsive layouts.
- Two complete and selectable UI/UX design versions.
- All public website page designs and content.
- All resident portal screens and interaction states.
- All private-finances screens and access-related presentation states.
- Board/Admin interface concepts for the workflows described in the SOW.
- Clickable navigation, buttons, tabs, filters, forms, dialogs, and realistic demonstration interactions.
- Local mock data for residents, lots, ledger entries, ARC records, financial documents, announcements, and payment options.
- Desktop, tablet, and mobile layouts.
- Reusable components and a shared design system.
- Mandatory footer credit on every applicable screen.

### Excluded from the prototype

- WordPress installation, theme, plugin, or database development.
- Production backend, API, database, or server integration.
- Real resident account creation or authentication.
- Real email delivery, invitation emails, or password-reset emails.
- Real Square transactions, payment processing, or payment reconciliation.
- Zelle transaction verification or bank integration.
- Actual protected-file storage or production authorization enforcement.
- Live QuickBooks/Xero integration or automatic Square webhooks.
- Native iOS or Android applications.

All functionality in the prototype is for demonstration and client review. Simulated states must be clearly treated as prototype behavior and must not imply that production security, accounting, authentication, or payment processing is already implemented.

## 4. Source Website, Brand Assets, and Typography Requirements

### 4.1 Existing Website Is the Visual Source of Truth

Before creating the visual design, inspect the existing website at **https://thefloridahamlets.com/** and any original website files, backups, media folders, or brand assets supplied by the client.

Reuse all relevant existing assets and brand elements wherever available, including:

- HOA logo and existing logo variations.
- Existing community photographs and approved images.
- Existing icons, illustrations, and graphics.
- Existing banners, background images, and visual elements.
- Existing brand colors and design tokens.
- Existing font family and available font weights/styles.
- Existing favicon and other identity assets.
- Existing copy and approved community information.
- Existing document thumbnails or other relevant media.

Do not replace available original assets with AI-generated images, unrelated stock imagery, generic illustrations, or newly invented branding. Do not create a new logo or a new brand identity unless explicitly requested by the client.

### 4.2 Asset Inspection and Inventory

Create an asset inventory before completing the page designs. Record:

- Asset name and file type.
- Original source URL or supplied file path.
- Intended page/component use.
- Whether the asset is suitable for desktop, mobile, or both.
- Any missing, low-resolution, outdated, or inaccessible asset that needs client input.

Use the original image files where possible rather than screenshots of the website. Preserve suitable image quality and aspect ratio. Use responsive image sizing and appropriate cropping without distorting the original asset.

### 4.3 Handling an Unavailable or Placeholder Website

The project background states that the previous 2018 website crashed and a temporary GoDaddy Airo placeholder replaced it. Therefore:

- Inspect the currently accessible domain, but do not assume that a temporary placeholder represents the original brand design.
- Look for original site exports, backups, WordPress uploads, supplied media, archived assets, and client-provided files.
- If an original logo, image, font, or design asset cannot be found, record it in an **Asset Gaps** list for client confirmation.
- Do not silently invent a replacement or claim that an unavailable asset was reused.
- Where an asset is missing, use a clearly identified neutral placeholder only for the review prototype, and make the replacement requirement visible in the handover notes.

### 4.4 Font-Family Consistency — Mandatory

The existing website's font family is the typography source of truth.

- Identify the actual font family from the existing website's CSS, loaded font files, or supplied brand files.
- Reuse the same font family across **every page and every UI version**.
- Define the global font once through the Tailwind theme or global CSS and use shared typography tokens.
- Preserve available font weights and styles where supplied.
- Use a consistent type scale for headings, body text, labels, buttons, tables, navigation, and form fields.
- Do not mix unrelated font families between pages or between the two design versions.
- Do not introduce a decorative heading font or a separate dashboard font.
- Do not substitute a new Google Font or another external font merely for visual preference.
- If the original font cannot be retrieved, document the issue and use one consistent, visually appropriate fallback only for the prototype, clearly marking it for client confirmation before WordPress implementation.

**Acceptance rule:** A heading, paragraph, button, navigation item, form, table, resident screen, and admin screen must all follow the same approved typography system. No page may look as though it belongs to a different website.

## 5. Two Complete UI/UX Design Versions

Prepare both options as complete, navigable prototypes. Do not present one homepage concept and treat the remaining pages as unfinished extensions. Every page and workflow listed in this plan must be represented in both options.

### Version A — Community-Focused / Warm Editorial

Design direction:

- Friendly, welcoming, established community feel.
- Clear editorial hierarchy and generous whitespace.
- Prominent community introduction and announcement presentation.
- Warm use of the existing brand palette, without changing the source identity.
- Readable document categories and payment information.
- Calm, approachable resident dashboard and clear financial summaries.
- Simple, reassuring forms and login experience.

This option should emphasize community identity, readability, and straightforward access to information.

### Version B — Modern / Structured Community Portal

Design direction:

- More structured, contemporary layout while retaining the original brand identity.
- Stronger use of layout grids, cards, compact information panels, and clear section separation.
- Dashboard-oriented presentation for resident balances, recent ledger activity, ARC statuses, and financial documents.
- Clearer visual grouping for dues options, payment methods, resources, and Board tools.
- Efficient navigation and information density without making the interface feel crowded.

This option should emphasize organization, task completion, and quick access to resident and Board information.

### Rules That Apply to Both Versions

- Use the same source assets, font family, approved content, page list, functionality, and underlying navigation structure.
- Keep the same labels, dates, dues figures, policies, and contact details across both versions.
- Differences should be design and layout choices, not differences in scope or functionality.
- Ensure both options are fully responsive.
- Ensure both options include every required page, state, and interaction.
- Make it straightforward to switch between Version A and Version B during the client review.
- Keep the design system coherent across public, resident, and admin experiences within each version.

## 6. Information Architecture and Required Screens

The prototype must cover the following pages and functional screens.

### 6.1 Public Website

#### A. Home — `/`

Include:

- Main navigation and HOA identity.
- A clear introduction to The Florida Hamlets.
- Community facts: 51 single-family homes and established in 2001.
- A prominent disclosure that the community does not have a shared pool, clubhouse, or shared green spaces, and is surrounded by protected conservation wetland, in line with the supplied project information.
- Board announcements preview.
- Dues summary and a clear link to the full dues page.
- Quick links to Resources, News, Pay Dues, and Contact.
- Clear resident sign-in access.
- Footer with required MOBRILZ credit.

Suggested content direction:

- Explain what The Florida Hamlets HOA is.
- Keep the community description factual and concise.
- Do not imply amenities that the community does not provide.
- Use approved existing community imagery where available.

#### B. About — `/about` and/or `/#about`

Include:

- HOA/community profile.
- Established year and community size.
- Community context and relevant information.
- No-shared-amenities disclosure.
- Links to relevant resources and contact information.

The SOW references both `/#about` and `/about`. Show a coherent About experience in the prototype and document the preferred canonical URL/anchor behavior for client approval.

#### C. News & Board Announcements — `/news`

Include:

- News/announcement listing.
- Announcement title, date, excerpt, and optional image.
- Individual announcement detail view or an expanded detail state.
- Empty state when no announcements are available.
- Navigation back to the News listing.

The content should be represented as editable WordPress posts in the future implementation.

#### D. Resources — `/resources`

Create clearly separated document categories.

**Governing Documents**

- Declaration of Covenants / CC&Rs.
- Bylaws.
- Rules & Regulations.
- Articles of Incorporation.

**Forms & Applications**

- Architectural Change Request (ARC) form.
- Tenant Registration Form.
- Vehicle Registration Form.

For each document, show an appropriate title, category, short description where supplied, and a visible PDF download action. Use supplied document names and assets. If a PDF is not yet supplied, show a clearly marked prototype placeholder rather than inventing a file.

#### E. Pay Dues — `/dues`

Show the HOA payment options as understandable cards or sections.

| Payment option | Amount / details |
|---|---|
| Monthly | Amount/link to be supplied by the client |
| Quarterly — one-time | $310.55 |
| Quarterly — recurring | $310.55; recurring dates: January 1, April 1, July 1, and October 1 |
| Semi-Annual | $620.70 |
| Annual | $1,241.26 |
| Custom fine | Client-provided Square link or checkout configuration |

Also include:

**Zelle**
- Payee: `hoa@thefloridahamlets.com`
- Display the client-provided Zelle QR code where available.
- Provide clear payment instructions without implying that a payment has been verified.

**Check / Money Order / Drop-Box**
- Address: `2539 Hamlets Lane`
- Present the check/drop-box instructions clearly.

**Late Fee FAQ**
- Reflect the supplied By-Laws Section 6 policy: late fees begin on the 15th of the due quarter and continue every two weeks thereafter.
- Do not invent additional fees, grace periods, exceptions, or legal interpretations.

**Important amount verification:** The supplied semi-annual and annual figures do not exactly equal two and four times the stated quarterly amount. Preserve the supplied figures in the prototype and flag the amounts for client/Board confirmation. Do not silently recalculate or change them. The monthly amount and relevant Square link are also pending client input.

The prototype may show the Square action as a demonstration button or open a client-approved test/destination URL if one is supplied. Do not collect card information or process an actual payment.

#### F. Contact — `/contact`

Include:

- Board contact details.
- HOA email: `hoa@thefloridahamlets.com`.
- Inquiry form with name, email, subject, and message fields.
- Required-field validation states.
- Submit confirmation state.
- Error state for demonstration.

The prototype form must simulate submission only. Actual email delivery will be implemented later in WordPress.

### 6.2 Authentication and Access Screens

#### A. Resident Sign In — `/login` or `/sign-in`

Include:

- Email field.
- Password field.
- Show/hide password control.
- Sign-in action.
- Forgot-password link.
- Message explaining that resident access is invite-only.
- No public registration form or create-account link.

#### B. Forgot Password

Include:

- Registered email field.
- Submit action.
- Confirmation state explaining that reset instructions would be sent in the production system.
- Invalid email/error demonstration state.

#### C. Password Setup / Invitation State

Demonstrate the resident's first-time invitation experience:

- Invitation/activation screen.
- New password and confirm password fields.
- Validation states.
- Expired invitation state with a request-new-link message.

No real invitations or password changes will be performed in the React prototype.

#### D. Unauthorized / Inactive Account States

Show understandable states for:

- Visitor trying to access a protected page without signing in.
- Inactive resident attempting to enter the portal.
- User attempting to access a resident-only screen without the required role.

These are UI demonstrations only. Production access control must be implemented and enforced server-side in WordPress.

### 6.3 Private Financial Postings — `/finances`

Design the protected financial documents experience.

Include categories for:

- Budgets.
- Profit & Loss Statements.
- Balance Sheets.
- Reserves.

Include:

- Page title and short explanation.
- Document title, period/date, category, and PDF action.
- Empty state when no reports are published.
- Sign-in prompt for logged-out visitors.
- Resident/Admin access presentation.

The prototype must make the access boundary understandable. It must not claim to provide production-grade security or real private file protection.

### 6.4 Individual Resident Portal — `/portal`

The portal must include the following screens and states.

#### A. Resident Dashboard

Display:

- Resident's name.
- Assigned lot/home address.
- Account status.
- Current balance due or credit balance.
- Quick actions for My Ledger, ARC Forms, Finances, and Pay Dues & Fines.
- Recent ledger activity.
- ARC status summary.
- Relevant Board announcements or notices where suitable.

Use clearly identified mock resident data. Do not use real resident personal or financial information in the prototype unless explicitly provided and approved for demonstration.

#### B. My Ledger

Display an itemized ledger with:

- Entry date.
- Description.
- Entry type: Dues, Fine, Late Fee, Payment, or Credit.
- Billing cycle: Monthly, Quarterly, Semi-Annual, Annual, or One-Time.
- Amount.
- Payment method: Square, Zelle, Check, or N/A.
- Status: Paid, Unpaid, or Partial.
- Notes where applicable.

Also include:

- Current balance due.
- Clear credit/overpayment display.
- Filters for date, entry type, and status.
- Responsive table or card layout for mobile.
- Empty state when no ledger entries exist.

Use mock scenarios to demonstrate balance behavior, including:

- $310.55 quarterly dues with no payment → $310.55 due.
- $310.55 quarterly dues with a $200.00 payment → $110.55 due.
- Fully paid dues → $0.00 due.
- Overpayment → visible credit balance.
- Additional fine or late fee → increased outstanding balance.

For the prototype, calculate displayed totals from consistent mock data. Do not imply that the React frontend is the source of truth for actual HOA accounting.

#### C. ARC Forms

Display resident-specific ARC records with:

- Request title.
- Submission date.
- Approval date where applicable.
- Status: Approved, Pending, or Rejected.
- Board notes.
- PDF download/view action.

Include:

- List state with multiple sample records.
- Status labels with accessible text, not color alone.
- Empty state such as: “No ARC forms on file yet.”
- Mobile-friendly presentation.

#### D. Pay Dues & Fines

Provide the same payment options and amounts as the public `/dues` page, plus a clear way to return to the resident dashboard or ledger.

Include Square, Zelle, and Check/Drop-Box options. Demonstrate the action flow without accepting payment details or recording a payment as completed.

#### E. Resident Financial Documents

Provide a clear route to `/finances` and show the same protected financial document categories available to authenticated residents.

### 6.5 Board / Administrator Experience Prototype

The SOW requires Board members to manage the website, residents, ledger entries, ARC approvals, and financial PDFs from WordPress Admin. The React prototype must therefore show the intended administrative workflows so that the client can approve the complete experience before it is rebuilt in WordPress.

Create a separate, clearly labelled **Admin Demo** area. It is a design prototype for the future `wp-admin` experience, not a replacement CMS and not a custom production admin application.

Recommended Admin Demo navigation:

- Overview.
- Homes / Lots.
- Residents.
- Ledger.
- ARC Forms.
- Financial Documents.
- Resources.
- News / Announcements.
- Payment Settings / Information.

#### A. Admin Overview

Show summary cards such as:

- Total homes: 51.
- Active residents/accounts (use clearly identified demo data).
- Outstanding ledger balance (demo data only).
- Pending ARC requests (demo data only).
- Recently added ledger entries.
- Recent administrative activity.

Do not invent real financial totals or real resident status counts. Use labelled demonstration data.

#### B. Homes / Lots

Demonstrate:

- List of homes/lots.
- Lot/address.
- Linked resident account(s).
- Active/inactive or occupancy information where applicable.
- Home detail view.

Support the SOW's one-home-to-one-or-more-resident-account scenario, including a shared household login or multiple resident users linked to a single home. The chosen production behavior must be confirmed by the Board.

#### C. Resident Management

Demonstrate:

- Resident list and search.
- Add resident form.
- Edit resident details.
- Full name.
- Email.
- Phone.
- Lot/home assignment.
- Active/Inactive status.
- Invitation status.
- Send/resend invitation action state.
- Resident detail view with ledger and ARC summaries.

Public self-registration must not be shown as an available workflow.

#### D. Ledger Administration

Demonstrate:

- Resident selector/search.
- Resident ledger history.
- Add ledger entry form.
- Edit entry form.
- Entry date.
- Entry type.
- Billing cycle.
- Amount.
- Payment method.
- Status.
- Notes.
- Current balance summary.
- Partial payment and credit scenarios.

The interface must distinguish a payment being entered by an administrator from a Square transaction being automatically confirmed. The SOW specifies manual verification and manual ledger updates.

#### E. ARC Administration

Demonstrate:

- ARC request list.
- Search/filter by resident and status.
- Add ARC record.
- Assign to resident.
- Title and dates.
- Upload-PDF presentation state.
- Approved/Pending/Rejected status selector.
- Board notes.
- Save/publish state.

#### F. Financial Document Administration

Demonstrate:

- List of financial PDFs.
- Add document.
- Title.
- Category: Budget, P&L, Balance Sheet, or Reserves.
- Reporting period/date.
- PDF upload presentation state.
- Published/unpublished status.
- Edit/replace document state.

#### G. Public Content and Resource Administration

Demonstrate the intended future WordPress content-management workflows for:

- Editing public page content.
- Publishing/editing announcements.
- Adding or replacing governing PDFs.
- Adding or replacing forms.
- Updating public dues information and payment instructions.
- Updating Board contact details.

Do not recreate every WordPress core setting. Focus on the SOW's HOA-specific daily Board tasks and show how each will map to WordPress Admin in the implementation.

#### H. Payment Information / Settings

Demonstrate editable configuration fields or cards for:

- Monthly Square link and amount (pending client input).
- Quarterly one-time Square link.
- Quarterly recurring Square configuration/reference.
- Semi-Annual Square link.
- Annual Square link.
- Fine payment link.
- Zelle payee and QR asset.
- Check/drop-box instructions.

This is a visual configuration concept. Do not store real API secrets in frontend code or commit credentials to the prototype.

---

## 7. Content and Data Requirements

### 7.1 Content Must Be Complete Enough for Client Review

Curate the prototype content from the SOW and approved project understanding. Avoid empty placeholder sections, generic lorem ipsum, repeated filler copy, or unrelated template content.

Use accurate, readable content for:

- Community introduction.
- HOA background.
- About information.
- News/announcement examples clearly marked as sample content if the Board has not supplied actual announcements.
- Resources and document descriptions.
- Dues and payment instructions.
- Late-fee FAQ.
- Contact page.
- Sign-in and invite-only messaging.
- Resident dashboard labels and guidance.
- Ledger terminology.
- ARC statuses and Board notes.
- Financial document categories.
- Admin form labels and workflow instructions.

Do not fabricate legal text, bylaw clauses, actual Board announcements, real resident names, payment confirmation, opening balances, or unpublished financial data. Where the client has not provided source material, use clearly labelled illustrative copy/data and list the missing input.

### 7.2 Confirmed Project Facts to Use

- Community: The Florida Hamlets Homeowners Association.
- Community size: 51 single-family homes.
- Established: 2001.
- Community does not have a shared pool, clubhouse, or shared green spaces; the supplied project description notes protected conservation wetland surroundings.
- HOA email: `hoa@thefloridahamlets.com`.
- Check/money-order drop-box address: `2539 Hamlets Lane`.
- Zelle payee: `hoa@thefloridahamlets.com`.
- Quarterly dues: `$310.55`.
- Quarterly recurring dates: January 1, April 1, July 1, and October 1.
- Semi-Annual dues: `$620.70`.
- Annual dues: `$1,241.26`.
- Monthly amount/link: to be supplied by the client.
- Custom fine payment: client-provided Square link or checkout configuration.
- Late fees: per the supplied By-Laws Section 6 wording, beginning on the 15th of the due quarter and continuing every two weeks thereafter.

### 7.3 Data Fixtures

Use local mock data files for prototype demonstration. Suggested fixture groups:

- `homes` — 51 lot/home records, with non-identifying demonstration values if exact addresses are not supplied.
- `residents` — clearly fictional or anonymized resident records.
- `ledgerEntries` — examples covering dues, fines, late fees, payments, credits, and partial payments.
- `arcRequests` — approved, pending, and rejected examples.
- `financialDocuments` — sample report metadata and non-sensitive placeholder files.
- `resources` — public document metadata.
- `announcements` — sample Board announcement content marked as illustrative unless supplied by the Board.
- `paymentOptions` — approved values and placeholder destinations where client URLs are missing.

Keep mock data separate from presentation components so that the eventual WordPress integration can replace fixtures with API/backend data without rewriting page layouts.

---

## 8. Interaction and Prototype Behavior

All navigation and important controls must be clickable and demonstrate the intended user journey.

### Required interactions

- Public navigation between all public pages.
- Home page quick links.
- News listing to announcement detail and back.
- Resource category navigation and PDF action state.
- Dues option selection and payment-action demonstration.
- Contact form validation, submit, success, and error states.
- Sign-in form validation and simulated role-based entry.
- Forgot-password confirmation state.
- Invitation/password setup and expired-link states.
- Resident dashboard navigation.
- Ledger filters and responsive display.
- ARC filters/status display and PDF action state.
- Finance document listing and protected-page sign-in prompt.
- Admin list/search, add/edit forms, status selectors, upload presentation states, and save confirmations.
- Sign-out and return-to-public-site behavior.
- Switch between Version A and Version B for client review.

### Demo access

Provide a simple, documented way for the client/reviewer to preview the public visitor, resident, and Board/Admin views. Use mock accounts or a demo role selector. Do not create a hidden production-style bypass or imply that the prototype has real authentication.

### State management

Use React state and local mock data for prototype interactions. Keep components and data models structured so future API integration is straightforward. Persistence across browser reloads is optional and, if used, must only store non-sensitive demo state.

---

## 9. Recommended React + Tailwind Technical Structure

Use a maintainable React project structure. Vite is suitable for the frontend prototype. Use React Router or an equivalent routing solution for screen navigation.

Suggested structure:

```text
florida-hamlets-prototype/
├── public/
│   ├── assets/
│   │   ├── images/
│   │   ├── logos/
│   │   ├── icons/
│   │   ├── documents/
│   │   └── fonts/
│   └── favicon.*
├── src/
│   ├── app/
│   │   ├── App.jsx
│   │   ├── routes.jsx
│   │   └── layout/
│   ├── components/
│   │   ├── common/
│   │   ├── navigation/
│   │   ├── footer/
│   │   ├── forms/
│   │   ├── cards/
│   │   ├── tables/
│   │   ├── dialogs/
│   │   └── feedback/
│   ├── designs/
│   │   ├── version-a/
│   │   └── version-b/
│   ├── pages/
│   │   ├── public/
│   │   ├── auth/
│   │   ├── resident/
│   │   ├── finances/
│   │   └── admin-demo/
│   ├── data/
│   │   ├── homes.js
│   │   ├── residents.js
│   │   ├── ledger.js
│   │   ├── arc.js
│   │   ├── documents.js
│   │   ├── announcements.js
│   │   └── payment-options.js
│   ├── hooks/
│   ├── utils/
│   ├── styles/
│   │   ├── index.css
│   │   └── typography.css
│   └── main.jsx
├── docs/
│   ├── asset-inventory.md
│   ├── asset-gaps.md
│   ├── content-assumptions.md
│   └── prototype-review-guide.md
├── index.html
├── tailwind.config.*
├── package.json
└── README.md
```

The exact filenames may change during implementation, but keep the separation between reusable UI components, page layouts, design versions, mock data, and utilities.

### Technical implementation rules

- Use functional React components and reusable components.
- Use Tailwind CSS utilities and shared theme tokens.
- Use a central route definition.
- Keep data separate from page presentation.
- Avoid duplicating entire page implementations between the design versions; use shared content/data and switchable design/layout components where practical.
- Keep all assets locally organized and reference them consistently.
- Implement a global typography configuration based on the inspected source website font.
- Use semantic HTML and accessible form controls.
- Keep mock data and demo role state clearly separated from production concerns.
- Do not add WordPress, WooCommerce, PHP, or production backend dependencies to this React prototype.

---

## 10. Shared Design System and Component Requirements

Create a shared component library used consistently across both design versions.

### Global components

- Site header and responsive mobile navigation.
- Public navigation links.
- Resident sign-in action.
- Breadcrumbs where appropriate.
- Page heading and intro sections.
- Announcement cards.
- Document/resource cards.
- Dues/payment cards.
- FAQ accordion.
- Contact form fields and validation messages.
- Resident dashboard summary cards.
- Ledger table and mobile ledger cards.
- Status labels for Paid, Unpaid, Partial, Approved, Pending, Rejected, Active, and Inactive.
- Filter/search controls.
- Modal/dialog patterns.
- Confirmation and error states.
- Empty states.
- Protected-page access prompt.
- Admin sidebar/navigation and data tables.
- Site footer.

### Visual consistency

- Use one shared typography system throughout.
- Reuse source-site brand colors and approved assets.
- Maintain consistent spacing, content widths, button styles, input styles, border treatments, and card behavior.
- Use clear status text in addition to color.
- Ensure data-heavy screens remain readable and usable at mobile widths.
- Avoid unnecessary animation or visual effects that reduce readability.

---

## 11. Responsive Design Requirements

Every page and screen must be designed and tested at desktop, tablet, and mobile widths.

### Desktop

- Full navigation where suitable.
- Consistent content container and page alignment.
- Multi-column page sections where appropriate.
- Tables and dashboard summaries with readable spacing.

### Tablet

- Adapted navigation and card grids.
- Tables must remain usable without text clipping.
- Forms and dashboards should reflow naturally.

### Mobile

- Responsive navigation or accessible menu drawer.
- Single-column content where appropriate.
- Touch-friendly buttons and controls.
- No horizontal overflow.
- Ledger rows should become readable cards or use a well-considered responsive table treatment.
- Admin tables should provide an appropriate mobile presentation.
- Payment options and document downloads must remain easy to use.
- Footer credit must remain visible and readable.

Do not treat mobile as a compressed desktop layout. Design and review each screen at mobile width.

---

## 12. Accessibility and Usability

- Use semantic headings in a logical order.
- Provide labels for every form field.
- Provide keyboard-accessible navigation and controls.
- Ensure visible focus states.
- Use sufficient contrast based on the approved brand palette.
- Do not rely on color alone to communicate payment, account, or ARC status.
- Give icon-only buttons accessible labels.
- Provide helpful validation and error messages.
- Use descriptive link and button text.
- Ensure dialogs can be opened, closed, and operated accessibly.
- Preserve readable font sizes and line lengths across devices.

---

## 13. Mandatory Footer Credit

Add the following credit to the footer of **every page and every design version**, including public pages, authentication screens, resident portal screens, finance screens, and Admin Demo screens where the shared site footer is displayed:

**Designed and Developed by [MOBRILZ.com](https://mobrilz.com/)**

Requirements:

- Preserve the exact wording: `Designed and Developed by MOBRILZ.com`.
- Make `MOBRILZ.com` a clickable link to `https://mobrilz.com/`.
- Keep the credit visible, legible, and responsive.
- Do not hide it behind a collapsed footer, overlay, or mobile-only omission.
- Do not remove or replace it during visual refinement or client review.

---

## 14. Client Design and Approval Checklist

The following approvals are mandatory before the WordPress implementation begins.

### Design version presentation

- [ ] Version A is complete and navigable.
- [ ] Version B is complete and navigable.
- [ ] Both versions include all public pages.
- [ ] Both versions include all authentication and access states.
- [ ] Both versions include resident portal screens.
- [ ] Both versions include private financial screens.
- [ ] Both versions include Board/Admin workflow screens.
- [ ] Both versions use the existing website's relevant assets and brand identity.
- [ ] Both versions use the same approved font family consistently.
- [ ] Both versions include the mandatory MOBRILZ footer credit.
- [ ] Both versions are responsive on desktop, tablet, and mobile.

### Content and functionality review

- [ ] Community details and amenities disclosure are accurate.
- [ ] Dues values and recurring dates are reviewed by the Board.
- [ ] Monthly dues amount/link is supplied or visibly marked as pending.
- [ ] Late-fee wording is approved against the applicable By-Laws.
- [ ] Zelle payee and QR asset are confirmed.
- [ ] Check/drop-box address and instructions are confirmed.
- [ ] Governing document and form names are correct.
- [ ] Financial document categories are correct.
- [ ] Resident ledger fields and balance examples are approved.
- [ ] ARC statuses, fields, and Board notes are approved.
- [ ] Resident and admin navigation/workflows are approved.
- [ ] Missing assets and content dependencies are documented.

### Client approval

- [ ] Client has reviewed both complete design versions.
- [ ] Client has selected the preferred design version.
- [ ] Client has reviewed and approved every page and relevant interaction state.
- [ ] Client has approved desktop, tablet, and mobile layouts.
- [ ] Client has approved the visual assets, typography, and content treatment.
- [ ] Client has provided or confirmed missing content, images, PDFs, payment links, and brand files.
- [ ] Final prototype approval has been recorded.

**WordPress development must not begin until the client has selected a design version and approved all pages and required screens.** The approved React prototype becomes the visual and interaction reference for the WordPress build.

---

## 15. Prototype Quality Review and Acceptance Criteria

The prototype is ready for client approval when all the following are true:

1. Two distinct and complete UI/UX design versions are available.
2. Every required public page is implemented in both versions.
3. Every resident-facing screen and relevant state is implemented in both versions.
4. The private-finances access presentation is included.
5. Board/Admin workflow screens cover all SOW management tasks.
6. The public navigation and all important prototype actions work.
7. No required page is represented by an empty page or generic placeholder layout.
8. Curated content reflects the SOW and is clearly distinguished from illustrative sample data.
9. Existing website assets, font family, and brand elements have been reused wherever available.
10. Missing source assets and unresolved content inputs are recorded rather than silently replaced or invented.
11. Typography is consistent across all pages and both versions.
12. Desktop, tablet, and mobile layouts are usable and free from overflow/clipping.
13. Forms, filters, dialogs, tabs, buttons, and navigation provide appropriate demonstration states.
14. The mandatory footer credit appears on every required screen.
15. The selected version and every page have client approval before WordPress development begins.

---

## 16. Handover Deliverables

Provide the following for the prototype review and handover:

- Complete React + Tailwind source code.
- Version A and Version B, both fully navigable.
- All required page and workflow screens.
- Organized source assets and local font files where licensing and availability permit.
- Asset inventory and asset-gap notes.
- Mock data separated from presentation components.
- README with installation and local-run instructions.
- Prototype review guide explaining how to switch design versions and preview visitor, resident, and admin views.
- Content assumptions and pending client-input list.
- Client approval record identifying the selected design and approved pages.

The approved prototype should be structured so the WordPress implementation can reproduce the approved layouts and workflows while replacing local mock data and simulated actions with WordPress pages, the HOA custom plugin, WordPress user roles, protected document handling, and the agreed Square payment-link configuration.

---

## 17. Key Implementation Principles for the AI Development Agent

1. **Follow the SOW:** Do not omit any public page, resident feature, financial document category, or Board workflow described in this plan.
2. **Prototype only:** Build the frontend in React and Tailwind CSS. Do not start WordPress, PHP, WooCommerce, API, or database implementation.
3. **Two complete designs:** Build both UI/UX options across the entire site, not just two homepage mockups.
4. **Existing brand first:** Inspect and reuse the existing website's relevant assets, colors, font family, visual identity, and available content.
5. **Typography consistency:** Use one approved font family consistently throughout every route, component, and design version.
6. **No invented assets or facts:** Do not invent community amenities, policies, legal language, dues values, Board announcements, resident identities, or financial records.
7. **Flag missing inputs:** Document missing assets, PDFs, monthly dues information, payment URLs, or unresolved content for client confirmation.
8. **Curated content:** Use complete, polished, SOW-aligned content rather than lorem ipsum or generic template copy.
9. **Complete interactions:** Every visible primary action should navigate, validate, open a relevant state, or provide a clear prototype response.
10. **Realistic but simulated data:** Clearly label demonstration data and do not use the prototype to process real payments or handle real resident credentials.
11. **Security-aware presentation:** Demonstrate access boundaries and role-specific screens, while clearly recognizing that production enforcement must be implemented server-side in WordPress.
12. **Responsive by design:** Complete and review desktop, tablet, and mobile layouts for every page.
13. **Reusable architecture:** Separate mock data, components, layout, design versions, and routes so the approved prototype can guide the WordPress build.
14. **Mandatory footer credit:** Include `Designed and Developed by MOBRILZ.com` linked to `https://mobrilz.com/` throughout the prototype.
15. **Approval before WordPress:** Present both complete versions, obtain selection of one version, and secure approval for every page and required screen before starting WordPress implementation.

**End of implementation plan.**
