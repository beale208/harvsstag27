HARVS STAG 27 - SETUP (about 10 minutes)

1. SUPABASE (database)
   - supabase.com > New project (name: harvsstag27, any password, nearest region).
   - Left menu: SQL Editor > New query > paste everything from setup.sql > Run.
   - Left menu: Project Settings > API. Copy the Project URL and the anon public key.
   - Open config.js, replace the two PASTE lines with those values, save.

2. GITHUB (upload)
   - github.com > New repository, name it harvsstag27, then Add file > Upload files.
   - Drag in everything inside this folder (index.html, config.js, db.js, setup.sql, fonts, fr, img). Commit.

3. VERCEL (the website)
   - vercel.com > Add New > Project > pick the harvsstag27 repo > Deploy (no settings to change).
   - Project name harvsstag27 gives harvsstag27.vercel.app.
