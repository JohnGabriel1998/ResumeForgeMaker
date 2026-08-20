# ResumeForge

ResumeForge is a production-style resume builder for software developers and other professionals. It is a full-stack SaaS application: accounts, multiple documents, a three-panel editor, live A4 preview, templates, PDF/print export, and public resume URLs.

This project is intended to sit in a professional portfolio as a complete product, not a tutorial clone.

## Why I Built This

I built ResumeForge to prove I can ship a product end to end, not just a landing page or a CRUD demo.

A resume builder is a demanding design problem. The data is hierarchical. The editor has to feel instant. The output has to survive print, ATS parsers, and long content. Authorization has to be real, because people will type personal information into it. Those constraints forced me to think about architecture instead of screenshots.

I wanted a project that showed:

- Complex React state, including autosave, undo/redo, and live preview
- Typed forms and server-side validation
- Relational data plus a document model that can actually be edited
- Authentication and Row Level Security instead of trusting the client
- A template system that does not copy business logic into every layout
- Responsive UX that changes structure by breakpoint instead of shrinking a desktop page
- Deployment as a real Next.js app on Vercel

The sample resume in the product is my own starting point: John Gabriel Bagacina, software developer. The rest of the app is the system I wish existed when I was formatting that content by hand.

## Features

- Email/password authentication with protected routes
- Dashboard for multiple resumes, search, empty states, and account navigation
- Create, edit, duplicate, rename, delete, and publish resumes
- Three-panel editor on desktop, two-panel on tablet, tabbed Edit / Preview / Design on mobile
- Section reordering with drag-and-drop and keyboard-friendly move actions
- Duplicate experience and education entries
- Autosave with `Saving...` / `Saved just now`, plus manual save
- Undo and redo
- Six templates: Modern, Classic, Executive, Developer, Japan IT, and Japan Resume
- Design controls for font, size, color, spacing, margins, density, and ATS-friendly mode
- Live A4 preview
- Print Resume and Download PDF through the browser print pipeline
- Public resume pages at `/resume/[slug]`
- Account settings for profile name and password
- Accessible forms, focus states, confirmation dialogs, and toast feedback

## Tech Stack

- Next.js App Router and TypeScript
- Tailwind CSS and shadcn/ui
- React Hook Form and Zod
- Framer Motion
- Supabase Auth, Supabase Postgres, and Row Level Security
- Lucide React
- Vercel-ready production build

## Architecture

```text
src/
├── app/                 # routes: landing, auth, dashboard, editor, preview, public resume
├── components/          # UI, landing, dashboard, editor, resume templates
├── features/            # server actions and editor state
├── lib/                 # supabase clients, validation, demo data, helpers
├── types/               # resume document types
└── hooks/
```

Business logic lives in `features/` and `lib/`. Templates only render. The editor owns document state and persists through server actions. Authorization is enforced on the server with `auth.getUser()` and again in Postgres RLS. Client-supplied user ids are never trusted.

The resume itself is a typed document (`content` + `design` JSON). Normalized child tables exist for querying and are synced from that document on save. That keeps the editor atomic while still demonstrating a relational schema.

Template rendering follows one path:

```text
ResumeRenderer → TemplateRenderer → Modern | Classic | Executive | Developer
```

## Database Structure

See `supabase/schema.sql`.

| Table | Purpose |
| --- | --- |
| `profiles` | User profile, created on signup |
| `resumes` | Document metadata, JSON content, JSON design, publish state |
| `resume_sections` | Section order and visibility |
| `resume_experiences` | Work history |
| `resume_education` | Education |
| `resume_skills` | Skills |
| `resume_projects` | Projects |
| `resume_certifications` | Certifications |
| `resume_languages` | Languages |
| `resume_awards` | Awards |

All tables have timestamps, foreign keys, and RLS. Owners can read and write their rows. Published resumes are readable by anyone so public URLs work. Drafts stay private.

## Authentication

Supabase Auth handles email/password registration, login, logout, and session cookies through `@supabase/ssr`.

- `/dashboard`, `/editor`, `/settings`, and `/preview` require a session
- Logged-in users are redirected away from `/login` and `/register`
- Resume queries always filter by `auth.uid()` on the server
- RLS is the last line of defense, including for child tables

## Screenshots

Add product screenshots here after the first local run or Vercel deploy:

- Landing page hero
- Dashboard with resume cards
- Editor three-panel layout
- Public resume page
- Mobile tabbed editor

Suggested files:

```text
docs/screenshots/landing.png
docs/screenshots/dashboard.png
docs/screenshots/editor.png
docs/screenshots/public-resume.png
```

## Local Development

Requirements: Node.js 20+ and a Supabase project.

```bash
npm install
cp .env.example .env.local
```

Fill in the Supabase values, then run the SQL in `supabase/schema.sql` inside the Supabase SQL editor.

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

Create an account, then use **Create Resume** and keep “Use sample content” checked to load the John Gabriel Bagacina demo resume.

## Environment Variables

```text
NEXT_PUBLIC_SUPABASE_URL=
NEXT_PUBLIC_SUPABASE_ANON_KEY=
NEXT_PUBLIC_APP_URL=http://localhost:3000
```

Never commit `.env.local`. The anon key is a public client key; access control still depends on RLS policies in `schema.sql`.

## Deployment

The app is ready for Vercel.

1. Push the repository to GitHub.
2. Import the project in Vercel.
3. Set the three environment variables. Use your production URL for `NEXT_PUBLIC_APP_URL`.
4. In Supabase Auth, add that URL to the allowed redirect list, including `https://your-domain.vercel.app/auth/callback`.
5. Deploy. Vercel runs `npm run build`.

```bash
npm run build
```

The production build should complete with no TypeScript errors and no ESLint errors that fail CI.

PDF export uses the browser print dialog. In the print UI, choose **Save as PDF** and A4. That preserves template CSS, page breaks, and multi-page content more faithfully than rasterizing the page.

## Future Improvements

- Google and GitHub OAuth
- Image uploads for profile photos through Supabase Storage
- Server-side PDF generation with a headless browser for pixel-identical files
- Shared comments or hiring-manager view links with expiration
- Cover letter documents that reuse the same design system
- Version history beyond in-session undo/redo
- Integration tests around auth, RLS, and publish/unpublish

## License

Private portfolio project. Adapt it, but replace the sample personal data before publishing your own copy.
