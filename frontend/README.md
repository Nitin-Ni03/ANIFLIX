# ANIFLIX Frontend

A React + Vite frontend for the ANIFLIX anime listing site. This UI uses React Router for navigation and Tailwind CSS for styling.

## Overview

ANIFLIX is a frontend application that showcases anime content in a clean, responsive layout. It includes a home page with featured anime cards, an about section, a contact form, and a sign-in page.

The application is built with:

- React 18
- Vite for fast local development and optimized builds
- Tailwind CSS for utility-first styling
- React Router DOM for client-side navigation
- ESLint for code quality and consistency

## Key Features

- Client-side routing with `react-router-dom`
- Tailwind CSS utility styling with Vite integration
- Responsive layout for desktop and mobile views
- Modular component structure in `src/components`
- Static project data in `src/data/data.js`
- Reusable page templates for Home, About, Contact, and Sign In

## Project structure

- `src/main.jsx` — application entry point
- `src/App.jsx` — main app shell and layout
- `src/routes/AppRoutes.jsx` — route definitions and page mappings
- `src/pages` — page-level views for routing
- `src/components` — reusable UI and section components
- `src/styles/index.css` — global styles and Tailwind imports
- `src/data/data.js` — sample anime content and static data

## Available pages

- **Home** — anime cards, features section, FAQ and landing content
- **About** — information about the ANIFLIX project
- **Contact** — contact form and support details
- **Sign In** — user sign-in page layout

## Local development

To run the project locally:

```bash
npm install
npm run dev
```

Then open the local URL shown by Vite in your browser.

## Production build

To build the app for production:

```bash
npm run build
npm run preview
```

## Scripts

- `npm install` — install dependencies
- `npm run dev` — start local development server
- `npm run build` — create a production-ready build
- `npm run preview` — preview the production build locally
- `npm run lint` — run ESLint checks

## Contribution

If you want to extend the frontend:

1. Add new components under `src/components`
2. Add new page views under `src/pages`
3. Update routes in `src/routes/AppRoutes.jsx`
4. Add or modify data in `src/data/data.js`

## Notes

- This repository contains only the frontend for ANIFLIX.
- A backend or API integration is not included.
- Make sure Node.js and npm are installed before running commands.
