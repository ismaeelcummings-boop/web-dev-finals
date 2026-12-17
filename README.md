# Web Development Final Projects

Two browser apps share Supabase Auth and Postgres. **Kanban** includes personal and shared boards, draggable cards, saved ordering, card details, teammate access, and move history. **Live Poll** includes a host dashboard, quizzes, guest entry by code, live questions and vote counts, and saved session results.

## Live apps

- [Team Kanban](https://classroom-kanban-live-poll.loyaldog16384.chatgpt.site/kanban/)
- [Live Classroom Poll](https://classroom-kanban-live-poll.loyaldog16384.chatgpt.site/poll/)

The apps are deployed through Sites and use the shared Supabase project.

## Setup

1. Create a free Supabase project. In Authentication, enable email/password and anonymous sign-ins. Keep email confirmation enabled if you want hosts and teammates to verify their addresses. Students use anonymous browser sessions without an email, password, or visible account form.
2. Open the project's SQL Editor and run [the migration](supabase/migrations/20261214000000_apps.sql) once on an empty project. It creates tables, policies, RPCs, and the Realtime publication entries.
3. Copy `.env.example` to `.env.local`. Set the project URL and **publishable** key from Supabase Connect. Keep database passwords and service-role credentials out of the browser and repository.
4. Use Node 22. Run `npm ci` and `npm run dev`. Open the local URL printed by Vite, then choose Kanban or Live Poll. To check production, run `npm run build` and `npm run preview`.

## Schema and access

| Area | Tables | Access |
| --- | --- | --- |
| Accounts | `auth.users` | Managed by Supabase Auth |
| Kanban | `boards`, `board_members`, `columns`, `cards`, `activity` | Owner and members can access their board. Owners invite registered teammates by email. Board membership constrains assignees. |
| Poll setup | `quizzes`, `questions` | Host manages their own quizzes. Guests see the current question only. |
| Live sessions | `sessions`, `participants`, `responses`, `tallies` | A registered host opens and advances the session. Registered participants can vote once per active question. Guests can see their own vote and the host sees aggregate results. |

The app uses one anonymous Auth identity per browser profile to recognize returning guests. A separate browser profile constitutes a separate participant. The poll subscribes to session and tally changes with Supabase Realtime. The move RPC checks board access and stores card position and activity in one transaction.

## Public deployment

The included GitHub Actions workflow builds both apps for Pages. Set these repository Actions variables in **Settings → Secrets and variables → Actions → Variables**: `VITE_SUPABASE_URL` and `VITE_SUPABASE_PUBLISHABLE_KEY`. Choose **GitHub Actions** under **Settings → Pages**. Push the source to the `main` branch, or use **Run workflow**. The site's paths are `/kanban/` and `/poll/` under its Pages project URL. Add the deployed origin to Supabase’s allowed Auth redirect URLs. Confirm actual live URLs before submission.

## Plan the poll on the board

In Kanban, log in and choose **Create poll project plan** to create a real board and the remaining setup, testing, and deployment tasks in the database. Drag each card as you work. The selected board ID appears in the URL. Share the board with an authorized grader or teammate so the URL opens for them. The activity log records real moves. The repo contains the local project plan in [PLAN.md](PLAN.md).

## What Codex wrote

Codex wrote the application code, migration, setup docs, and deployment workflow from the course brief. No student edits were observed in this workspace when this README was created. Add your actual changes and test observations before submitting.

Run `npm test` to verify database behavior with a local PostgreSQL test runtime and simulated auth claims. See [DEMO.md](DEMO.md) for rehearsal scripts and [STATUS.md](STATUS.md) for checks and submission status.
