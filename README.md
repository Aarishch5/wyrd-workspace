# Wyrd Workspace

Projects, Clients, Finance, Hiring and Sales in one workspace.

Built with React, TypeScript, Vite and Tailwind CSS.

## Run locally

```bash
npm ci
npm run dev
```

## Checks

```bash
npm run lint
npm run build
```

## Pages

- Home shows pending work, search, filters and the next client call.
- Client details brings together the latest message, contacts and work across modules.
- Manager and Editor views show different navigation. Refreshing resets the view to Manager.
- Design system shows the colours, typography, spacing and eight shared components.

Sample dates use 20 December 2026, 10:00 am IST so deadlines and the client call stay consistent.

## GitHub Pages

Run `npm run build` and publish the contents of `dist` to GitHub Pages.

Asset paths are relative, and navigation uses hash URLs such as `/#/projects` or `/wyrd-workspace/#/clients/CL001`. This lets page refreshes work without server redirects.
