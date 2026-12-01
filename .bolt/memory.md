# Project memory

## Product intent & audience

- **OpenMainframe** — an open-source web hub acting as a launchpad/portal for open apps.
- Two core functions: (1) app directory to navigate to or connect external open-source apps, (2) built-in mini-apps ("sub apps") with useful features.
- Audience: open-source community and general visitors; no auth yet, all content shared globally across visitors.
- Anyone can add new apps to the directory via a form; entries persist in the shared database.

## Brand personality & voice

- Open-source, community-oriented, collaborative.
- Terminal-inspired aesthetic implies a technical, developer-friendly tone.

## Visual design & UX direction

- Dark, terminal-inspired design; production-worthy and non-cookie-cutter (per `.bolt/prompt`).
- **Inter** font family.
- Top navigation menu for site-wide routing.
- Home page: hero section, feature cards, quick links.
- App directory: searchable, category-filtered catalog; built-in apps open in-site, external apps link out.
- Sub-apps each have dedicated pages with tailored UIs.

## Decisions, constraints & rationale

- Stack: Vite + React + JSX + Tailwind CSS + Lucide React icons; no extra UI/theme packages (per `.bolt/prompt`).
- Backend: Supabase — tables for apps, notes, and community board posts (seeded with example apps).
- Routing: `react-router-dom` added for multi-page navigation.
- Path alias `@/` maps to `src/`.
- Built-in sub-apps selected: Notes (colored, pinnable sticky notes), Pomodoro Timer (focus/break, session counter), Unit Converter (length/weight/temperature), Community Board (open guestbook).
- No user accounts yet — data is shared globally; noted as a potential future feature.

## Open questions & assumptions

- User accounts: should visitors manage only their own notes/posts? Suggested next step, not yet implemented.
- Auth model and permissions undefined.
- "Connect any app" currently means linking out to external open-source projects; deeper API/integration connections not yet built.
- App directory categories seeded with examples; taxonomy may need refinement as the catalog grows.