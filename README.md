# OPTICNODE OS — Website Prototype

A responsive React + TypeScript + Vite website for OPTICNODE OS, built from the supplied brand identity, visual asset pack, voice samples, company information, pricing guide and website blueprint.

## Included

- Public landing page with hero, prerecorded voice demo player, agent suite, industry tabs, deployment steps, five pricing options, intake drawer, FAQ and footer.
- Local admin portal preview at `/admin` with pipeline/table views, package filtering, request detail panel and status updates.
- Original logo, illustrations, background images, SVG icons, voice samples, sound effects, transcripts and business documents supplied in the resource packs.
- A starter Supabase SQL schema and `.env.example` for a later production backend integration.

## Run locally

Requirements: Node.js 20+ and npm.

```bash
npm install
npm run dev
```

Open the local URL printed by Vite. Build for production with:

```bash
npm run build
npm run preview
```

## Important prototype boundaries

1. The public deployment intake submits to `public.leads` through the Supabase JavaScript client when `VITE_SUPABASE_URL` and `VITE_SUPABASE_ANON_KEY` are configured. It does not read lead records. Row Level Security must allow anonymous inserts only; verify that anonymous users cannot select, update or delete leads.
2. `/admin` is a visual/functionality preview only. Its preview phrase is not authentication and it is not secure. It still uses browser `localStorage`; do not publish it as an operational admin portal or confuse it with the Employee Portal.
3. The public form's insert-only request does not provide abuse protection. Before production, review RLS, add appropriate rate limiting and bot protection, complete consent language, and retain authenticated role-based access for staff.
4. The voice files are prerecorded. Scenario mapping in the supplied voice manifest is provisional. Confirm each recording's actual content before publishing scenario labels.
5. Only the Real Estate sample has a supplied transcript. Clinic and Agency transcripts are marked pending, so the interface intentionally does not claim synchronized captions for those recordings.
6. Third-party sound-effect licences were not included in the uploads. Verify commercial permissions and attribution requirements before production use. Sound effects are included in assets but are not auto-played.
7. Company legal identity, registered address, verified contact details, official domain and approved privacy/refund terms were not supplied. Draft policy materials are retained as source documents, not presented as final legal policy pages.
8. Performance claims such as sub-800ms latency and guaranteed booking are omitted until validated against the real production setup.

## Project structure

```text
opticnode-os/
├── public/assets/       # Supplied brand, visual, audio and business resources
├── src/App.tsx          # Public website and local admin preview
├── src/lead-submission.ts # Intake-to-leads field mapping
├── src/supabase.ts      # Supabase insert client
├── src/styles.css       # Responsive styling and motion
├── supabase/schema.sql  # Prototype starter only; not the Employee Portal schema
├── .env.example
├── WEBSITE_BLUEPRINT.txt
└── README.md
```

## Before GitHub / production

- Run `npm install` and `npm run build` on a machine with npm registry access.
- Review the page on mobile and desktop, and verify all audio labels against the recordings.
- Set `VITE_SUPABASE_URL` and `VITE_SUPABASE_ANON_KEY` in local `.env` configuration. For GitHub Pages, add the same names as repository Actions variables; the deploy workflow checks that both are present before building.
- Confirm the existing `public.leads` RLS policy allows `anon` INSERT only and preserves authenticated Employee Portal access. Do not grant anonymous SELECT, UPDATE or DELETE.
- `supabase/schema.sql` defines a separate prototype `deployment_requests` table. Do not apply it to the Employee Portal project.
- Complete legal and contact information and verify commercial asset licences.

No push or deployment was performed as part of this integration.
