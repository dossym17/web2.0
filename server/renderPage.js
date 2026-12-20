// Helpers for pages that contain changing data (home cards, search, item, form result)
const fs = require('fs');
const path = require('path');

const publicDir = path.join(__dirname, '..', 'public');

// Replaces special characters, so user text is shown as text and not run as HTML
function escapeHtml(text) {
  return String(text)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

// Puts content into the same header and footer as the pages in views/
function renderPage(title, content) {
  return `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>MovieHub - ${title}</title>
  <link rel="stylesheet" href="/style.css">
</head>
<body>
  <header class="header">
    <div class="container">
      <a href="/" class="logo">MOVIEHUB</a>
      <nav class="nav">
        <a href="/">Home</a>
        <a href="/about">About</a>
        <a href="/contact">Contact</a>
      </nav>
      <form action="/search" method="GET" class="search-form">
        <input type="search" name="q" placeholder="Search titles" aria-label="Search titles" required>
        <button type="submit">Search</button>
      </form>
    </div>
  </header>

  <main class="result-page">
    <section class="page-header">
      <div class="container">
        <h1>${title}</h1>
      </div>
    </section>

    <section class="section">
      <div class="container">
      ${content}
      </div>
    </section>
  </main>

  <footer class="footer">
    <div class="container">
      <p>&copy; 2026 MovieHub · Team IT-2507</p>
    </div>
  </footer>
</body>
</html>`;
}

// Poster of a title. If the image file is not in public/images yet,
// a CSS cover is shown instead, so a page never has a broken image.
function renderPoster(movie) {
  if (movie.image && fs.existsSync(path.join(publicDir, movie.image))) {
    const alt = movie.imageAlt || `${movie.title} poster`;
    return `<img class="poster-image" src="${escapeHtml(movie.image)}" alt="${escapeHtml(alt)}">`;
  }

  return `<div class="poster poster-${movie.id}">
              <span class="poster-icon">${movie.icon}</span>
              <span class="poster-title">${escapeHtml(movie.title)}</span>
              <span class="poster-tag">${escapeHtml(movie.tagline)}</span>
            </div>`;
}

// Card of a title, the same on Home and in the search results
function renderMovieCard(movie) {
  return `<div class="movie-card">
            ${renderPoster(movie)}
            <div class="movie-info">
              <span class="badge">${escapeHtml(movie.type)}</span>
              <h3>${escapeHtml(movie.title)}</h3>
              <div class="movie-meta"><span>${movie.year} · ${escapeHtml(movie.genre)}</span><span class="rating">★ ${movie.rating}</span></div>
              <a href="/item/${movie.id}" class="details-link">View Details</a>
            </div>
          </div>`;
}

module.exports = { escapeHtml, renderPage, renderPoster, renderMovieCard };
