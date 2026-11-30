# n8n: turn form responses into prep plans

n8n doesn't need to run 24/7. The website saves requests in Supabase (see `../supabase`), and n8n fetches them whenever you start it.

```
Run now (or the optional 2-hour schedule)
   │
Settings (Supabase URL + secret key)
   │
Fetch new requests ── rows with status "new" from Supabase
   │
Loop over leads, one at a time:
   ├─ Valid? ── no ──▶ Mark invalid (reason saved in "notes")
   │   yes
   ├─ Rules & scoring   fit score, tier A/B/C, asked-vs-needed, flags
   ├─ Build LLM request
   ├─ Ollama            n8n's built-in Ollama step writes the plan
   ├─ Assemble plan     Markdown prep document
   ├─ Save plan to disk ──▶ ./leads/<id>.md   ← you review & edit this
   └─ Mark processed    status → "processed", plan_file filled in
```

If Ollama fails, that lead stays `new` and is picked up again on the next run.

## Setup

1. **Start n8n** (needs Docker Desktop):
   ```bash
   cd n8n
   docker compose up -d
   ```
   Then open http://localhost:5678.

   If you already run n8n in your own container, make sure a folder on your computer is mounted to `/home/node/.n8n-files`. Otherwise plans can't be saved.
2. **Import the workflow:** Workflows → Import from file → `consultation-workflow.json`.
3. **Fill in Settings:** open the **Settings** step and paste your Supabase **Project URL** and **secret key** (`sb_secret_…` or the legacy `service_role` key). This is not the publishable key the website uses.
4. **Connect Ollama (once, shared by both workflows):**
   - Open the **Ollama** step. Under **Credential**, choose **Create new credential**.
   - Set **Base URL** to `http://host.docker.internal:11434`. Leave the API key empty and save.
     n8n runs in Docker, so `localhost` would point at n8n itself rather than at Ollama.
   - Open **Build LLM request** and set the model, exactly as `docker exec -it ollama ollama list` shows it:
     ```js
     const MODEL = 'llama3.1';
     ```
   - The Ollama step already uses thinking off (needed for most models), an 8k context window (so long prompts aren't cut off), and keeps the model loaded for 10 minutes. You can change these under the step's **Options**.
5. **Run:** click **Execute workflow** (or **Run now**). New plans appear in `n8n/leads/`, and the rows in Supabase change to `processed`.

Optional: enable **Every 2 hours** and activate the workflow. It then runs automatically while n8n is up.

## Your routine

1. Start Docker and n8n, then click **Execute workflow**.
2. Open the new files in `n8n/leads/` (VS Code, Obsidian, Typora).
3. Check **At a glance** and **Flags**, read the plan, and fix what's wrong.
4. Add your notes under **Our edits / notes after review**.
5. Set `status: reviewed` in the file, and in Supabase's Table Editor too if you like.
6. Take the call and pitch. Then update the status to `pitched`, `won` or `lost`.

## Changing the logic

| What | Step |
|---|---|
| Supabase URL, secret key, max leads per run | **Settings** |
| Scores for budget, size, timeline; keywords; regulated industries | **Rules & scoring** |
| Instructions to the LLM, plan sections, model | **Build LLM request** |
| Ollama address | the Ollama credential (Base URL) |
| Temperature, context length, max answer length | **Ollama** step → Options |
| Layout of the Markdown plan, output folder | **Assemble plan (Markdown)** |

The same code is in `code/` as plain files for reading and version control.

## Privacy

- The lead's email address and page URL are not sent to the LLM.
- With Ollama, the plan is generated entirely on your computer.
