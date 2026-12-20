// MovieHub - Express application (Assignment 2)
// This file only sets up the app: middleware, routes, error handling, start.
const express = require('./server/express');
const path = require('path');

const logger = require('./server/logger');
const movieRoutes = require('./server/movieRoutes');
const movieController = require('./server/movieController');

const app = express();
const PORT = process.env.PORT || 3000;

// Middleware (the order is important: they run from top to bottom)
app.use(logger); // logs every request, so it goes first
app.use(express.static(path.join(__dirname, 'public'))); // /style.css
app.use('/public', express.static(path.join(__dirname, 'public'))); // /public/style.css, same path as in Live Server
app.use(express.urlencoded({ extended: true })); // puts form data into req.body

// Routes
app.use('/', movieRoutes);

// Unknown routes: we get here only if nothing above sent a response
app.use(movieController.notFound);

// Errors: Express recognizes an error handler by its four parameters
app.use(movieController.handleError);

app.listen(PORT, (err) => {
  if (err) {
    console.error('Server could not start:', err.message);
    process.exit(1);
  }
  console.log(`MovieHub server is running at http://localhost:${PORT}`);
});
