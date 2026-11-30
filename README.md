# AI consulting — website + lead pipeline

| Folder | What |
|---|---|
| `website/` | Astro site (EN/DE) with the consultation form |
| `supabase/` | Database: `schema.sql` (form requests) and `prospects.sql` (lead finder) |
| `n8n/` | **Consultation prep:** fetches new form requests, writes a prep plan per lead (`README.md`)<br>**Lead finder:** finds businesses on Google Maps, researches them, drafts outreach (`LEAD-FINDER.md`) |
| `test-form.mjs` | Checks the form → Supabase connection: `node test-form.mjs` |

Set up in this order: **supabase → website → n8n**. Each folder has its own README.
