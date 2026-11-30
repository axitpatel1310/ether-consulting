# Form storage: Supabase

Every consultation request is saved in a Supabase table, 24/7, on the free plan. n8n picks up new rows whenever you run it.

## Setup (about 5 minutes, once)

1. **Create a project.** Go to [supabase.com](https://supabase.com), then **New project**. Choose region **Central EU (Frankfurt)** and set any database password.
2. **Create the table.** Open **SQL Editor → New query**, paste all of `schema.sql` and click **Run**. You should see "Success. No rows returned".
3. **Copy two values** from **Project Settings → API Keys** (or **API**):
   - the **Project URL**, like `https://abcdefgh.supabase.co`
   - the **publishable** key (`sb_publishable_…`) or, on older projects, the **anon** key (`eyJ…`)
4. **Paste them into `website/src/config.ts`:**
   ```ts
   supabaseUrl: 'https://abcdefgh.supabase.co',
   supabaseKey: 'sb_publishable_…',
   ```
   Save, and the website picks it up automatically. There's no `.env` file and no restart needed.
5. **Test** from the `ai-consulting` folder:
   ```cmd
   node test-form.mjs
   ```
6. **For n8n,** copy the **secret** key (`sb_secret_…`, or the legacy **service_role** key) into the n8n **Settings** step.

   ⚠️ Never put the secret key into the website.

## Where to see requests

**Table Editor → consultation_requests.** You can also change `status` by hand there: `reviewed`, `pitched`, `won` or `lost`.

| Column | Meaning |
|---|---|
| `status` | `new`, then `processed` (plan created) or `invalid` |
| `plan_file` | name of the Markdown plan in `n8n/leads/` |
| `notes` | your notes, or the reason a row is invalid |

## Security

- The website's key can **only insert** new rows. It can't read, change or delete anything; `schema.sql` sets this up with Row Level Security.
- The database itself rejects missing fields, invalid email addresses, unknown option values and submissions without consent.
- Data is stored in Frankfurt (EU). Mention "Supabase (form storage, EU)" in your Datenschutzerklärung or privacy policy.

## Lead finder table

For the n8n lead finder, also run `prospects.sql` once (SQL Editor → New query → paste → Run). It creates the `prospects` table, which only n8n's secret key can access. Details: `../n8n/LEAD-FINDER.md`.
