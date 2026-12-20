// Custom middleware: prints the HTTP method and URL of every request
function logger(req, res, next) {
  console.log(`${req.method} ${req.originalUrl}`);
  next(); // pass control to the next middleware or route
}

module.exports = logger;
