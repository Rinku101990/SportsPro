# SportsPro Frontend Prototype

A lightweight React + Vite homepage prototype for SportsPro. Desktop uses a wide sports-OTT layout; mobile follows the supplied SportsPro Android app's dark, app-like content structure.

## Requirements
- Node.js 18.0 or newer
- npm

## Run locally
```bash
npm install
npm run dev
```
Open the local URL printed by Vite (usually http://localhost:5173).

## Production build
```bash
npm run build
npm run preview
```
The production files are generated in `dist/`.

## Project structure
```text
src/
  components/       Reusable header, hero, section-title and content sections
  data/content.js   Demo content only; replace with backend API data later
  App.jsx           Homepage composition
  main.jsx          React entry point
  styles.css        Responsive dark UI styles
public/assets/      Put approved SportsPro/team/tournament assets here
```

## Important implementation notes
- All match, tournament and highlight data currently comes from `src/data/content.js` and is sample content for the visual prototype.
- Buttons and navigation are visual prototype interactions; live streaming, authentication, search, subscriptions and backend API calls are not connected.
- No backend code, database, credentials or API endpoints are included or modified.
- Replace the text-based demo crests and generated CSS artwork with the exact approved SportsPro logo, team logos, tournament posters and match banners before production.
- The Google Fonts import is optional. For fully self-hosted/offline delivery, remove the import in `src/styles.css` and bundle licensed font files locally.

## Handoff checklist
1. Confirm brand logo, approved font and colour tokens.
2. Replace demo data with approved fixtures and assets.
3. Connect existing backend APIs after endpoint/response confirmation.
4. Wire all buttons to real routes/actions.
5. Test current Chrome, Safari, Firefox and Android/iOS viewport sizes.
6. Run `npm run build` before deployment.
