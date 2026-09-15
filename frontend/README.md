# ANIFLIX

ANIFLIX is a responsive anime discovery frontend built with React and Vite. It presents a curated catalog of popular anime, project information, contact details, and a sign-in interface in a dark, mobile-friendly UI.

> This repository contains the frontend only. The catalog, FAQ content, contact form, and sign-in screen currently use local/static data and are not connected to a backend or authentication provider.

## Features

- Responsive anime catalog with ratings, release years, episode counts, and poster artwork
- Client-side navigation between the main app pages
- Home page sections for featured anime, product features, and FAQs
- About, Contact, and Sign In views
- Reusable React components for navigation, footer content, cards, forms, and page sections
- Tailwind CSS styling with Vite integration

## Tech stack

- React 19
- Vite 8
- React Router DOM 7
- Tailwind CSS 4
- ESLint 10

## Routes

| Path | Page |
| --- | --- |
| `/` | Home page and anime catalog |
| `/about` | About ANIFLIX |
| `/contact` | Contact form and support information |
| `/sign-in` | Sign-in interface |

## Project structure

```text
src/
├── components/       Reusable page and UI components
├── data/             Local anime and FAQ data
├── pages/            Route-level page components
├── routes/           React Router configuration
├── styles/           Global styles and Tailwind entry point
├── App.jsx           Browser router and application shell
└── main.jsx          Application entry point
```

Anime artwork is stored in `src/assets`, and static public files are stored in `public`.

## Getting started

### Prerequisites

- Node.js 20 or newer
- npm

### Install and run

```bash
npm install
npm run dev
```

Open the local URL printed by Vite, usually `http://localhost:5173`.

## Available scripts

| Command | Description |
| --- | --- |
| `npm run dev` | Start the Vite development server |
| `npm run build` | Create a production build in `dist` |
| `npm run preview` | Preview the production build locally |
| `npm run lint` | Run ESLint across the project |

## Production build

```bash
npm run build
npm run preview
```

The generated `dist` directory can be deployed to any static hosting provider configured for a single-page application. Configure the host to serve `index.html` for client-side routes.

## Contributing

1. Create or update reusable UI in `src/components`.
2. Add route-level views in `src/pages`.
3. Register new routes in `src/routes/AppRoutes.jsx`.
4. Update local catalog or FAQ content in `src/data/data.js`.
5. Run `npm run lint` and `npm run build` before opening a pull request.
