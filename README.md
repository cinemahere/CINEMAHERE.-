# CINEMA HERE — Website starter

A mobile-friendly wedding photography website for CINEMA HERE, using the supplied logo and seven supplied portfolio photos. Theme: charcoal/black with rose-pink accents.

## Included
- React + Vite website
- Responsive home, experience, portfolio, packages and enquiry sections
- Supplied Cinema Here logo and portfolio images
- WhatsApp enquiry handoff to +91 96647 71982

## Run locally
1. Install Node.js LTS from https://nodejs.org/
2. Extract this ZIP.
3. Open a terminal in this folder.
4. Run `npm install`
5. Run `npm run dev` and open the local URL shown in the terminal.
6. Run `npm run build` to create the production build.

## Important before public launch
This is the public-facing website foundation only. Private client albums, password protection, secure admin photo uploads, and cloud photo storage are **not implemented yet**. Those require a backend with real authentication and storage access rules (for example, Supabase). Do not store client photos or passwords in browser localStorage.

The previous starter's demo price editor used a hard-coded PIN and browser localStorage. Its public entry point has been removed from this version; do not restore it as a real admin login. We will add a secure admin area after backend setup.
