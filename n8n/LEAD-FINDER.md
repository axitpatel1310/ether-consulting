# Lead finder (n8n workflow)

You type a niche and a place, and the agent finds businesses on Google Maps. For each company it reads the website, scores how well the company fits you, and drafts a personal first message. **You review the drafts and send them yourself.**

```
What to search (niche, place, how many, de/en)
   │
Search Google Maps ── name, address, website, phone, rating
   │
Skip known companies ── never research the same business twice
   │
For each company:
   ├─ Read website     homepage + Impressum / contact / about (contact person, emails)
   ├─ Ollama           summary, pain points, fit score 0–100, best service, hook, drafts
   └─ Save to Supabase table "prospects"
   │
Run report ── n8n/leads/prospects_<date>_<niche>-<place>.md (best first)
```

## Setup (once)

### 1. Supabase table

In Supabase, open **SQL Editor → New query**, paste all of `supabase/prospects.sql` and click **Run**. Only n8n's secret key can access this table; the website's key cannot.

### 2. Google Maps API key

1. Go to [console.cloud.google.com](https://console.cloud.google.com) and create a project, for example "lead-finder".
2. Open **APIs & Services → Library**, search for **Places API (New)** and click **Enable**. Google asks for a billing account; there is a monthly free credit.
3. Open **APIs & Services → Credentials → Create credentials → API key**. Then click **Edit**, and under **API restrictions** allow only **Places API (New)**.
4. Under **Billing → Budgets & alerts**, set a small budget alert, for example €10, so a mistake can't get expensive.

Each search requests website and phone numbers, which are in Google's higher-priced data tier. Check the current prices on Google's Places API pricing page. A run of 20 companies is a few cents to a few tens of cents.

### 3. Import and fill in Settings

In n8n, go to **Workflows → Import from file → `lead-finder-workflow.json`**. Open the **Ollama** step and select the same **Ollama** credential the consultation workflow uses (Base URL `http://host.docker.internal:11434`). Then open the **Settings** step and fill in:

| Setting | Value |
|---|---|
| `googleApiKey` | the key from step 2 |
| `supabaseUrl` | `https://zmwicvbharsvkqdmdzex.supabase.co` |
| `supabaseSecretKey` | the **secret** key, the same one as in the consultation workflow |
| `model` | the same Ollama model as in the consultation workflow |
| `senderName`, `companyName`, `bookingLink` | used to sign the drafted messages |

## Each run

1. Open **What to search** and set the niche, location, maxResults and language. For example: `Steuerberater` / `Berlin` / `20` / `de`, or `dental clinic` / `Toronto` / `20` / `en`.
2. Click **Execute workflow**. With a local model, expect roughly 30–90 seconds per company.
3. Open `n8n/leads/prospects_<date>_….md`. The best leads are at the top, each with its facts, score, reasons and drafts.
4. Check every draft against the company's website, because AI can be wrong. Edit, then send.
5. Track the lead in **Supabase → Table Editor → prospects** by changing `status` from `new` to `reviewed`, `contacted`, `replied`, `meeting`, and finally `converted` or `not_interested`.

Run the same search again later and only new businesses are researched.

## ⚠️ Rules for contacting people (not legal advice)

- **Germany (UWG §7):** cold **emails** to businesses generally need their prior consent, and a draft email alone doesn't change that. Safer first steps are a **phone call** (for B2B, presumed interest can be enough), a **LinkedIn** connection with a note, the company's **contact form** (check its terms), or a letter. Use the drafted email only once they have agreed or asked for information.
- **Canada (CASL):** a B2B email can be OK if the address is **published publicly** without a "no unsolicited messages" note and your message is relevant to their business role. Always identify yourself and include an easy way to opt out.
- **GDPR:** you're storing business contact data such as names and emails from websites. When you first contact someone, tell them where you got their details and that you'll delete them on request. If someone says no, set `status` to `not_interested` and don't contact them again.

The drafts already include an opt-out line ("reply 'no' and we won't contact you again").

## Changing the agent

| What | Step |
|---|---|
| Niche, place, number, language | **What to search** |
| Keys, model, your name and booking link | **Settings** |
| Which subpages are read, how much text | **Read website** (`SUBPAGE`, `MAX_CHARS`) |
| What the LLM looks for, scoring guide, message style | **Build LLM request** (`SYSTEM`) |
| Temperature, context length, max answer length | **Ollama** step → Options |
| Report layout | **Run report** |

The code of each step is also in `lead-finder/` as plain files.
