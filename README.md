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

1. The intake form currently stores submissions in the browser's `localStorage`. It does **not** transmit them to a database, email, WhatsApp or an admin server.
2. `/admin` is a visual/functionality preview only. Its preview phrase is not authentication and it is not secure. Do not publish it as an operational admin portal.
3. Before launch, connect the form to a server-side API/Edge Function and Supabase. Add validation, rate limiting, bot protection, consent language, secure staff authentication, role-based access and tested Row Level Security policies.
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
├── src/styles.css       # Responsive styling and motion
├── supabase/schema.sql  # Starter database schema (review before use)
├── .env.example
├── WEBSITE_BLUEPRINT.txt
└── README.md
```

## Before GitHub / production

- Run `npm install` and `npm run build` on a machine with npm registry access.
- Review the page on mobile and desktop, and verify all audio labels against the recordings.
- Add Supabase project URL and public anon key to local environment only after backend setup; keep service-role secrets server-side.
- Replace localStorage intake/admin behavior with secure database/API integration.
- Complete legal and contact information and verify commercial asset licences.

No GitHub repository has been created or pushed by this prototype build.
