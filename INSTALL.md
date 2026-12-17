# installing function-system

function-system is a static site (`site/`) on top of a Supabase project (database, sign-in, storage, realtime, edge functions). The tools (fling, x-nihil, x–屏, x-n cut, JL–t, GG–L, cormac, burroughs, bestand, gnosys) are part of the site and run in the browser. A few features call outside services through edge functions; each is optional and stays off until its keys are set.

The values to fill in are listed in `.env.example`, with where each one goes.

## what you need

- a Supabase project (the free plan is enough to start)
- somewhere to serve static files with HTTPS: Cloudflare Pages is what the repository is set up for (`_headers`, `.github/workflows/deploy.yml`), any static host works
- Node 22, to build x-nihil
- the Supabase CLI, only to deploy the edge functions

## 1. the database

1. In the Supabase dashboard, SQL editor, run `supabase/schema.sql`. It creates the tables, the rules of who reads and writes what (row level security), the helpers they use, the triggers that stamp each change and keep the activity log, the storage buckets `docs` and `xnihil-media` and the realtime publication. It inserts no data.
2. Add the first person, who will be the first admin. Nobody can sign in unless their address is in `members`:

   ```sql
   insert into public.members (email, person, is_admin) values ('you@example.org', 'you', true);
   insert into public.people (id, data) values ('you', '{"name": "You"}');
   ```

   Later members are added from the site (people, access) by an admin.
3. Authentication, in the dashboard:
   - Sign In / Providers: email on. Sign-ups stay allowed: the trigger `only_members_sign_up` refuses every address that is not in `members`.
   - URL Configuration: Site URL = the address of your site; add it to the redirect URLs too.
   - Emails: the site signs in with a 6-digit code. In the "Magic Link" and "Confirm signup" templates, put the code in the message (`{{ .Token }}`). For more than a few sign-ins a day, set your own SMTP server: Supabase's own mail is rate limited.

## 2. the site

1. Write the address and the publishable key of your Supabase project in `site/config.js` (Project Settings, API keys). The publishable key is meant to be public: what each person may read or change is decided by the database rules. The same file takes, optionally, the name of your group (`org`), an address for access requests (`contact`) and the funding tracks of grants and branches (`tracks`).
2. Build x-nihil and the other tools into the site:

   ```
   cd tools/xnihil && npm ci && npx vite build
   rm -rf ../../site/x-nihil/assets && cp -r dist/* ../../site/x-nihil/ && cp dist/feed.html ../../site/bestand/index.html && cp dist/axbe.html ../../site/axbe/index.html
   ```

3. Publish `site/`:
   - Cloudflare Pages, from GitHub: create a Pages project, put `CLOUDFLARE_API_TOKEN` (permission Cloudflare Pages: Edit) and `CLOUDFLARE_ACCOUNT_ID` in the repository's Actions secrets, the project's name in the Actions variable `PAGES_PROJECT`, and push to `main`.
   - By hand: `npx wrangler pages deploy site --project-name <your-project>`.
   - Another host: publish the folder as it is. The cache rules in `site/_headers` are Cloudflare's format and have to be rewritten for that host.
4. Open the site, write the address you put in `members`, ask for a code, enter.

To try it locally: `python3 -m http.server 8000` in `site/`, then add `http://localhost:8000` to the redirect URLs of Supabase.

## 3. the optional features

Each feature below is an edge function. Deploy it and set its secrets to turn it on; without it, that feature does not work and the rest of the site is not affected.

```
supabase login
supabase link --project-ref <project-ref>
supabase functions deploy ics --no-verify-jwt
supabase secrets set NAME=value
```

| feature | function | secrets | page that finishes the connection |
|---|---|---|---|
| your calendar (a private address to subscribe to from Google, Apple or Outlook) | `ics` (no JWT check) | none | |
| notes in intake read into proposals | `interpret` | `ANTHROPIC_API_KEY`, optionally `INTERPRET_MODEL`, `INTERPRET_FALLBACK`, `GROUP_DESCRIPTION` | |
| search for pictures, gifs, clipart and sounds, link previews in docs, files from an address | `xfind` | `CONTACT_EMAIL`, optionally `ARENA_TOKEN` (search across all of Are.na) | |
| Google Calendar in week | `gcal` | `GOOGLE_CLIENT_ID`, `GOOGLE_CLIENT_SECRET` | `gcal.html` |
| Dropbox in x-nihil and bestand | `dropbox` | `DROPBOX_APP_KEY`, `DROPBOX_LIBRARY`, `DROPBOX_EXPORT` | `dropbox.html` |
| Instagram publishing from bestand (through Buffer or the Instagram API) | `ig` (no JWT check) | `BUFFER_API_KEY`, or `IG_APP_ID` and `IG_APP_SECRET` | `ig.html` |
| ax(be: the pieces of a website kept as files in a GitHub repository | `desk` (no JWT check) | `GH_TOKEN`, `DESK_SITES`, optionally `DESK_AUTHOR_EMAIL` | |

`SUPABASE_URL`, `SUPABASE_ANON_KEY` and `SUPABASE_SERVICE_ROLE_KEY` are given to every function by Supabase. Set `SITE_URL` (the address of your site) for all of them, and `TIME_ZONE` if your group is not on Europe/Rome time (the two schedule checks in `schema.sql`, `private.desk_work` and `private.ig_work`, name the time zone too).

In the Google, Dropbox and Instagram apps, the redirect address is `https://<your site>/gcal.html`, `/dropbox.html`, `/ig.html`.

The scheduled publishing of `ig` and `desk` needs two cron jobs: they are at the end of `supabase/schema.sql`, commented out, with the secret they send.

## 4. what the code does not cover

- The briefing by email and the evening reading of intake are not in this code: in the original installation they are scheduled runs of an assistant outside the repository. Without them the briefing choice in settings saves the preference and sends nothing.
- Fonts: the families in `site/x-nihil/fonts` are free fonts, each with its licence in `LICENSES.txt`. Fonts with a commercial licence have to be bought for your own domain.

## tests

The scripts in `tests/` run with Playwright against `site/` served on localhost, with the database calls mocked:

```
cd tests && node run156.js
```
