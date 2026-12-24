# মুক্ত HSC — study.arafatarzu.me

Live Next.js HSC Science study app. Bangla UI, chapter-wise PYQ percentage estimates, prediction topics, study path, free material links, daily plan, MCQ practice, progress sync.

## Database
Supabase-ready. Create project, run `supabase/schema.sql`, set env:
`NEXT_PUBLIC_SUPABASE_URL`, `NEXT_PUBLIC_SUPABASE_ANON_KEY`, `SUPABASE_SERVICE_ROLE_KEY`, `ADMIN_TOKEN`.
Without env, app uses fallback local data and browser progress; admin material POST returns 503 instead of faking a save.

## Admin
`/admin` posts to `/api/materials` with `x-admin-token`. Token checked timing-safe server-side.

## Progress sync
Browser generates device UUID, saves progress locally, posts to `/api/progress`; Supabase upserts by device_id when configured.

No copied paid content. Percentages are estimated importance, not official board marks.
