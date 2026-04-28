# CPMA Convention Dashboard — Next.js Rewrite Plan

## Why Next.js

- Deploy on Vercel with `facentral.com` domain
- Password protection via Vercel's built-in password protection (or middleware)
- Global CDN edge, no cold starts
- React ecosystem: better interactive table, state management, animations
- Professional PWA feel

---

## Tech Stack

| Layer | Choice |
|---|---|
| Framework | Next.js 14 (App Router) |
| Language | TypeScript |
| Styling | Tailwind CSS |
| Interactive Table | TanStack Table v8 |
| Charts | Recharts |
| Icons | Lucide React |
| State (Email Writer) | React useState + localStorage |
| Data | Static CSV loaded at build time (`cpma_flat.csv`) |
| Deployment | Vercel |

---

## Design Language

- **Theme:** Dark sidebar, light content area — professional BI tool feel
- **Font:** Inter (Google Fonts) via Next.js
- **Colors:**
  - Background: `#0f1117` (sidebar) / `#f9fafb` (content)
  - Customer badge: `#16a34a` (green)
  - Vendor badge: `#2563eb` (blue)
  - Incidental badge: `#9ca3af` (grey)
  - Needs Review badge: `#d97706` (amber)
  - Accent: `#7c3aed` (violet)
- **No emojis in UI** — use Lucide icons instead

---

## Data

- **Source:** `/public/data/cpma_flat.csv` (copied from CPMA-CONVENTION-V2)
- **Load:** Parsed once at build time, cached in a React context
- **Columns available:** 95 cols including company_name, classification, badge, booth_number, location_city, location_country, domain, linkedin_url, primary_fit, scale, company_size, is_exhibitor, attendee_count, attendee_names_with_titles, attendee_emails, attendee_linkedin_profiles, one_liner, message_ideas, fa_match_type, fa_total_revenue, needs_review_reason, etc.

---

## 4 Views (Sidebar Navigation)

### Sidebar (always visible)
- Logo/title: "CPMA Convention"
- Nav items: Quick Lookup | Email Writer | Segment Explorer | Help
- Active state highlighted
- Sticky, full-height dark sidebar

---

### View 1: Quick Lookup (`/`)
**URL:** `/` (default view)
**Purpose:** Instant search — someone says their name on the convention floor

**Components:**
1. Large search input (autofocused, prominent)
2. Results list — searched by `company_name` AND `attendee_names_with_titles`
3. Single company card showing:
   - Company name + classification badge
   - City/Country
   - Booth number (if exhibitor)
   - Primary fit
   - Scale + size
   - One-liner pitch
   - Message ideas
   - Attendees with job titles (e.g. "John Smith (VP Sales)")
   - Email + LinkedIn links
   - FA match status + revenue
   - Needs review warning (if applicable)
4. External links: Website, LinkedIn open in new tabs

**UX details:**
- Results update as you type (debounced 200ms)
- Shows "Found N results" or "No results"
- If exactly 1 result, card expands automatically
- If multiple, list with expand-on-click cards
- Classification badge color-coded

---

### View 2: Email Writer (`/email-writer`)
**URL:** `/email-writer`
**Purpose:** Write outreach emails company by company

**Components:**
1. **Segment filter** — radio: All | Customers only | Vendors only | Exhibitors only
2. **Navigation bar:**
   - "← Previous" / "Next →" buttons
   - Company dropdown selector
   - Progress: "Company 5 of 43 — [Company Name]"
   - Progress bar (visual)
3. **Two-column layout:**
   - **Left — Company Context** (uses same company card as Quick Lookup, slightly condensed)
   - **Right — Email Draft**
     - Textarea (monospace font, ~350px height)
     - Character count
     - "💾 Save draft" / "📋 Copy" / "🗑️ Clear" buttons
     - "✓ N chars saved" status indicator
4. **Bottom bar:**
   - "📁 N draft(s) saved this session"
   - "📥 Export all as CSV" button → downloads `cpma_email_drafts.csv`

**State:** `localStorage` keyed by `cpma_drafts` (JSON: `{[company_name]: draft_text}`)

**Email template pre-fill:**
```
Hi [attendee_first_name],

[Re: {company_name} —] I noticed your operation at CPMA this week[f" ({city})"] and wanted to connect regarding {message_ideas}.

[Personalized opening based on: {message_ideas[:100]}...]

[Insert your pitch here — primary fit: {primary_fit}]

Looking forward to connecting at the show.

Best,
```

---

### View 3: Segment Explorer (`/explorer`)
**URL:** `/explorer`
**Purpose:** Browse full company list with filters

**Components:**
1. **KPI cards row:** Total | Customers | Vendors | Exhibitors
2. **Filter row:**
   - Segment radio: All | Customers | Vendors | Incidental | Needs Review
   - Country multiselect
   - Size multiselect
   - Exhibitor toggle: All | Exhibitors only | Non-exhibitors
3. **Table (TanStack Table):**
   - Columns: Company Name | Classification | City | Country | Booth | Primary Fit | Attendees | FA Match
   - Sortable by all columns
   - Search/filter within table
   - Pagination: 25/50/100 rows
   - Click row → detail drawer slides in from right
4. **Detail drawer:**
   - Full company card (same as Quick Lookup)
   - Close button

---

### View 4: Help (`/help`)
**URL:** `/help`
**Purpose:** Definitions, always accessible from sidebar

**Components:**
- Clean documentation page
- Section for each view with usage explanation
- Classification definitions (Customer / Vendor / Incidental / Needs Review)
- Other definitions (Primary Fit, Exhibitor, FA Match, Scale, Size, Toronto-area)
- Clean typography, easy to scan

---

## Project Structure

```
cpma-dashboard/           ← project root
├── app/
│   ├── layout.tsx         ← root layout: dark sidebar + content
│   ├── page.tsx           ← Quick Lookup (default)
│   ├── email-writer/
│   │   └── page.tsx
│   ├── explorer/
│   │   └── page.tsx
│   └── help/
│       └── page.tsx
├── components/
│   ├── Sidebar.tsx        ← persistent sidebar nav
│   ├── CompanyCard.tsx    ← reusable company detail card
│   ├── DataContext.tsx    ← React context: company data
│   ├── QuickLookup.tsx
│   ├── EmailWriter.tsx
│   ├── SegmentExplorer.tsx
│   └── HelpPage.tsx
├── lib/
│   ├── data.ts            ← CSV loading + parsing utilities
│   └── types.ts           ← TypeScript interfaces
├── public/
│   └── data/
│       └── cpma_flat.csv  ← 1,284 companies × 95 cols
├── tailwind.config.ts
├── next.config.js
├── package.json
└── PLAN.md
```

---

## Implementation Steps

1. **Init Next.js project** with TypeScript + Tailwind
2. **Copy CSV** to `public/data/cpma_flat.csv`
3. **Build data layer:** CSV loader + TypeScript types
4. **Build DataContext:** React context providing company list to all views
5. **Build Sidebar component:** sticky dark sidebar with nav
6. **Build CompanyCard component:** reusable detail card
7. **Build Quick Lookup page:** search + results + card
8. **Build Email Writer page:** segment filter + nav + two-column layout + localStorage
9. **Build Segment Explorer page:** KPIs + filters + TanStack Table + drawer
10. **Build Help page:** documentation
11. **Test locally:** all 4 views render correctly
12. **Deploy to Vercel**

---

## Verification Tests

- [ ] CSV loads 1,284 companies
- [ ] Quick Lookup finds company by name AND attendee name
- [ ] Email Writer pre-fills template with company data
- [ ] Email Writer saves drafts to localStorage, survives refresh
- [ ] Email Writer exports CSV with correct columns
- [ ] Segment Explorer filters work (segment, country, size, exhibitor)
- [ ] Segment Explorer table is sortable and paginated
- [ ] Classification badges show correct colors
- [ ] All external links open in new tabs
- [ ] Help page renders cleanly
- [ ] Sidebar highlights active view
- [ ] Dark sidebar + light content layout works
- [ ] All pages load without console errors
- [ ] Vercel deployment succeeds with `facentral.com` domain
