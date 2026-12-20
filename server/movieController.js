// Handler functions: what the server does for each route
const fs = require('fs');
const path = require('path');
const movies = require('../src/movies.json');
const { escapeHtml, renderPage, renderPoster, renderMovieCard } = require('./renderPage');

const viewsDir = path.join(__dirname, '..', 'views');
const messagesFile = path.join(__dirname, '..', 'src', 'messages.json');

// Returns text without extra spaces, or '' if the value is missing or not text
function cleanText(value) {
  return typeof value === 'string' ? value.trim() : '';
}

// Reads the old messages, adds the new one and writes the full list back.
// If the file is broken, JSON.parse throws an error and nothing is overwritten.
function saveMessage(newMessage) {
  let messages = [];
  if (fs.existsSync(messagesFile)) {
    messages = JSON.parse(fs.readFileSync(messagesFile, 'utf8'));
  }
  messages.push(newMessage);
  fs.writeFileSync(messagesFile, JSON.stringify(messages, null, 2));
}

// GET /
function getHome(req, res) {
  const page = fs.readFileSync(path.join(viewsDir, 'index.html'), 'utf8');
  const cards = movies.map(renderMovieCard).join('\n          ');
  res.send(page.replace('<!-- MOVIE_CARDS -->', () => cards));
}

// GET /about
function getAbout(req, res) {
  res.sendFile(path.join(viewsDir, 'about.html'));
}

// GET /contact
function getContact(req, res) {
  res.sendFile(path.join(viewsDir, 'contact.html'));
}

// POST /contact
function postContact(req, res) {
  const body = req.body || {}; // req.body is undefined if no form data was sent
  const name = cleanText(body.name);
  const email = cleanText(body.email);
  const message = cleanText(body.message);

  if (!name || !email || !message) {
    return res.status(400).send(renderPage('Message Not Sent', `
      <p class="text">Please fill in all fields: name, email and message.</p>
      <a href="/contact" class="btn">Back to Contact</a>`));
  }

  // Only letters of any alphabet, at least 3, no spaces, digits or symbols
  if (!/^\p{L}{3,}$/u.test(name)) {
    return res.status(400).send(renderPage('Message Not Sent', `
      <p class="text">The name must have at least 3 letters, without spaces, digits or symbols.</p>
      <a href="/contact" class="btn">Back to Contact</a>`));
  }

  // Simple check: text @ text . text
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
    return res.status(400).send(renderPage('Message Not Sent', `
      <p class="text">Please enter a valid email address.</p>
      <a href="/contact" class="btn">Back to Contact</a>`));
  }

  try {
    saveMessage({ name, email, message });
  } catch (err) {
    console.error('Could not save the message:', err.message);
    return res.status(500).send(renderPage('Message Not Saved', `
      <p class="text">Something went wrong on our side. Please try again later.</p>
      <a href="/contact" class="btn">Back to Contact</a>`));
  }

  res.send(renderPage('Message Sent', `
      <p class="text">Thank you, ${escapeHtml(name)}! Your message has been saved.</p>
      <a href="/" class="btn">Back to Home</a>`));
}

// GET /search?q=...
function search(req, res) {
  const q = cleanText(req.query.q);

  if (!q) {
    return res.status(400).send(renderPage('Empty Search', `
      <p class="text">Please enter a movie or series title in the search field.</p>
      <a href="/" class="btn">Back to Home</a>`));
  }

  const found = movies.filter((movie) =>
    movie.title.toLowerCase().includes(q.toLowerCase()));

  const cards = found.map(renderMovieCard).join('\n          ');

  res.send(renderPage('Search Results', `
      <p class="text">You searched for: <strong>${escapeHtml(q)}</strong></p>
      ${found.length > 0
    ? `<div class="movie-grid">${cards}</div>`
    : '<p class="text">No titles found. Try another search.</p>'}`));
}

// GET /item/:id
function getItem(req, res) {
  const id = req.params.id; // route parameters are always strings
  const movie = movies.find((item) => String(item.id) === id);

  const details = movie
    ? `<div class="details">
        <div class="details-poster">
          ${renderPoster(movie)}
        </div>
        <div class="details-info">
          <span class="badge">${movie.type}</span>
          <h2>${movie.title}</h2>
          <dl class="details-list">
            <dt>Year</dt><dd>${movie.year}</dd>
            <dt>Type</dt><dd>${movie.type}</dd>
            <dt>Genre</dt><dd>${movie.genre}</dd>
            <dt>Rating</dt><dd class="rating">★ ${movie.rating}</dd>
          </dl>
          <p class="text">${movie.description}</p>
          <a href="/" class="btn">Back to Home</a>
        </div>
      </div>`
    : '<p class="text">There is no title with this ID in our catalog yet.</p><a href="/" class="btn">Back to Home</a>';

  res.send(renderPage('Title Details', `
      <p class="text">Item ID: <strong>${escapeHtml(id)}</strong></p>
      ${details}`));
}

// Any unknown route
function notFound(req, res) {
  res.status(404).sendFile(path.join(viewsDir, '404.html'));
}

// Any error: 4xx if the request was wrong (for example, a broken URL), otherwise 500
function handleError(err, req, res, next) {
  if (res.headersSent) {
    return next(err);
  }
  console.error('Error:', err.message);

  if (err.status >= 400 && err.status < 500) {
    return res.status(err.status).send(renderPage('Bad Request', `
      <p class="text">The server could not understand this request.</p>
      <a href="/" class="btn">Back to Home</a>`));
  }

  res.status(500).send(renderPage('Server Error', `
      <p class="text">Something went wrong on our side. Please try again later.</p>
      <a href="/" class="btn">Back to Home</a>`));
}

module.exports = {
  getHome,
  getAbout,
  getContact,
  postContact,
  search,
  getItem,
  notFound,
  handleError,
};
