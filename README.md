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
- REST API

## Getting Started

Follow these steps to run the project locally.

### 1. Clone the repository

```bash
git clone https://github.com/miladamooii/movie-app.git
```

### 2. Navigate to the project directory

```bash
cd movie-app
```

### 3. Run the application

Open `index.html` in your browser, or use the **Live Server** extension in VS Code.

## Project Structure

```text
movie-app/
├── index.html
├── css/
│   └── style.css
├── js/
│   └── app.js
├── assets/
│   └── images/
└── README.md
```

## Future Improvements

- Add dark/light theme support.

---

If you find this project useful, feel free to star the repository!
