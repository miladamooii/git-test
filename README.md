# Movie App

A responsive Single Page Application (SPA) for discovering and exploring movies, built with **HTML, CSS, and Vanilla JavaScript**.

## Features

- **Movie Search:** Search for movies by title.
- **Movie Details:** View detailed information about each movie.
- **Watchlist:** Save movies with the bookmark button and browse them later at `#/watchlist`. The list is stored in `localStorage`.
- **Genre Filters:** Filter the Popular Movies carousel by genre with chips, and browse full genre, popular, and trending results with infinite scroll.
- **Loading Feedback & Error Recovery:** Skeleton placeholders while data loads, plus inline retry messages for failed or slow requests, including infinite scroll and genre filters.
- **Dynamic Content:** Browse and display movie data dynamically without reloading the page.
- **Single Page Navigation:** Navigate between different views without full-page refreshes.
- **Scroll Restoration & Back to Top:** Revisiting a page resumes your previous scroll position (auto-loading infinite-scroll pages when needed), with a floating back-to-top button.
- **Responsive Design:** Optimized for desktop, tablet, and mobile devices.
- **Interactive UI:** Smooth user interactions and dynamic page updates.

## Technologies Used

- HTML5
- CSS3
- JavaScript (Vanilla JS)
- REST API (TMDb)
- Webpack + Babel
- Prettier

## Getting Started

### 1. Clone the repository

```bash
git clone https://github.com/miladamooii/git-test.git
```

### 2. Navigate to the project folder

```bash
cd git-test
```

### 3. Install the dependencies

```bash
npm install
```

### 4. Run the application

```bash
npm start
```

This opens the dev server with live rebuilds. The repository also ships with a
pre-built version at the repo root (`index.html`), so you can open that file
directly (or through any static server) without building anything.

## Scripts

| Command                | What it does                                              |
| ---------------------- | --------------------------------------------------------- |
| `npm start`            | Dev server with live reload (`webpack serve`)             |
| `npm run dev`          | One-off development build                                 |
| `npm run build`        | Production build into `dist/`                             |
| `npm run build:pages`  | Production build, then copy it to the repo root for Pages |
| `npm run format`       | Format the source with Prettier                           |
| `npm run format:check` | Verify the source is formatted                            |

## Project Structure

```text
src/
├── index.js                  # entry point: styles, bootstrapping
├── index.html                # HTML template
└── app/
    ├── App.js                # rebuilds the page shell on every route change
    ├── api/                  # TMDb endpoints, API key and fetch wrapper
    ├── router/
    │   ├── Router.js         # hash -> route table, page lifecycle
    │   └── routes/           # one file per view (home, movie, genre, ...)
    ├── components/
    │   ├── layout/           # Nav, Footer, Main, BackToTop
    │   ├── ui/               # loaders, errors, section titles, 404
    │   ├── cards/            # movie poster and cast cards
    │   ├── modals/           # trailer and image lightboxes
    │   ├── home/             # sliders and the genre filter
    │   ├── movie/            # movie detail view
    │   ├── person/           # person detail view
    │   ├── results/          # infinite result grids
    │   └── search/           # search overlay
    ├── services/             # watchlist, infinite scroll, scroll, loading state
    ├── utils/                # formatting, slugs, html escaping, swiper setup
    ├── styles/               # global stylesheets
    └── assets/               # images and favicon
```

## Contributing

Run `npm run format` before committing so the code style stays consistent.

---

If you find this project useful, feel free to star the repository!
