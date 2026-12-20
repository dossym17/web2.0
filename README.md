# MovieHub

**Assignment 2: Web Application Architecture with Express**

## Project Overview

MovieHub is a web catalog of movies and TV series. Each title shows its type, genre, release year and rating. Visitors can search titles, open a page for each title and send a message to the team. The server is built with Node.js and Express.

## Team Members

- University: **Astana IT University**
- Group: **IT-2507**

Team members:

- Meiram Dosym
- Dosymzhan Sansyzbay
- Nurtas Yerkebay

## Technologies Used

- Node.js v24.15.0 and npm 11.12.1
- Express 5
- HTML5 and CSS3
- JSON files for data storage

## Assignment 1 Overview

The first version was a static website with Home, About, Contact and 404 pages. The server used only the built-in `http`, `fs` and `path` modules, and the routes were checked manually with `if / else`.

## Assignment 2 Features

- The server is rewritten with Express; manual routing with `http` is no longer used.
- Routes and handler functions are separated into `server/movieRoutes.js` and `server/movieController.js`.
- Three middleware functions: `express.static()`, `express.urlencoded()` and a custom logger.
- Title search with the query parameter `q`.
- Search results are shown as cards with a poster, genre, year, rating and a View Details link.
- A page for each title with the route parameter `id`: poster, year, type, genre, rating and description.
- Responsive card grid: 3 cards in a row on desktop, 2 on tablets and phones, 1 on very small screens.
- A contact form with server-side validation: all fields are required, the name must have at least 3 letters (no spaces, digits or symbols), and the email must be valid.
- Valid messages are added to `src/messages.json`; earlier messages are kept.
- A 404 page for unknown routes and a 500 response for server errors.

## Project Structure

```text
MovieHub/
├── public/
│   ├── images/              # poster files (see Image Credits)
│   ├── style.css            # styles for all pages
│   └── live-server.js       # moves pages from Live Server to Express
├── views/
│   ├── index.html           # Home
│   ├── about.html           # About
│   ├── contact.html         # Contact form and team contacts
│   └── 404.html             # page for unknown routes
├── server/                  # server code
│   ├── movieRoutes.js       # route definitions
│   ├── movieController.js   # handler functions
│   ├── logger.js            # logs the HTTP method and URL
│   ├── renderPage.js        # movie cards, posters and the page template
│   ├── express.js           # Express 5.3.0 bundled into one file
│   └── express.LICENSES.txt # licenses of Express and its dependencies
├── src/                     # JSON data
│   ├── messages.json        # saved contact messages
│   └── movies.json          # list of titles
├── app.js                   # app setup and start
├── package.json
├── package-lock.json
├── .gitignore
└── README.md
```

## Routes and HTTP Methods

| Method | Route         | Description                                  | Status        |
|--------|---------------|----------------------------------------------|---------------|
| GET    | `/`           | Home page                                    | 200           |
| GET    | `/about`      | Project and team information                 | 200           |
| GET    | `/contact`    | Contact form                                 | 200           |
| POST   | `/contact`    | Checks the form and saves the message        | 200, 400, 500 |
| GET    | `/search?q=`  | Shows the value of `q` and matching titles   | 200, 400      |
| GET    | `/item/:id`   | Shows the value of `id` and title details    | 200           |
| any    | unknown route | 404 page                                     | 404           |

Files from `public/` are available directly, for example `/style.css`.

## Installation and Run Instructions

1. Open the project folder in a terminal.
2. Start the server (`npm install` is not needed, Express is included in `server/express.js`):

   ```bash
   npm start
   ```

3. Open http://localhost:3000 in a browser.
4. Press `Ctrl + C` in the terminal to stop the server.

**Live Server in VS Code:** start the Express server as shown above, then open `views/index.html` with Live Server. The page moves to http://localhost:3000, because movie cards, search, item pages and the form need Express. If Express is not running, only Home, About and Contact open, with a note about starting the server.

## Team Member Contributions

> **Proposed distribution. The team must confirm or correct it before submission, then delete this note.**

| Team member         | Contribution                                                              |
|---------------------|---------------------------------------------------------------------------|
| Meiram Dosym        | `app.js`, routes, logger middleware, 404 and error handling               |
| Dosymzhan Sansyzbay | Contact form, server-side validation, saving messages to JSON             |
| Nurtas Yerkebay     | Search and item pages, navigation, styles, README                         |

## Image Credits

The posters in `public/images/` were cropped from screenshots provided by a team member. The original web source of the images is not recorded; the team must add it here before submission.

| File | Title | Rights belong to |
|------|-------|------------------|
| `inception.jpg` | Inception (2010) | Warner Bros. / Legendary Pictures |
| `breaking-bad.jpg` | Breaking Bad (2008), season 1 | AMC / Sony Pictures Television |
| `interstellar.jpg` | Interstellar (2014) | Paramount Pictures / Warner Bros. |
| `stranger-things.jpg` | Stranger Things (2016), season 1 | Netflix |
| `the-dark-knight.jpg` | The Dark Knight (2008) | Warner Bros. / DC |
| `game-of-thrones.jpg` | Game of Thrones (2011), season 1 | HBO |

**Terms of use:** the posters are protected by copyright and are not under a free license. They are used only in this non-commercial student project to identify the titles, and no permission was requested from the rights holders.

If an image file is missing, the site shows a CSS cover made by the team.

## AI Tools Usage

We used an AI assistant (Claude by Anthropic) in this assignment. It wrote most of the Express code, refactored the Assignment 1 server, updated the pages and styles, reorganized the project files, built the movie cards, the search results and the title pages, helped with debugging, ran the tests listed below and prepared this README.

## Testing

The routes were tested with HTTP requests from the terminal (`curl`), and the pages were checked in Chrome at desktop, tablet and mobile widths. All six posters were checked on Home, in the search results and on the title pages. All checks passed:

| Request                                        | Expected result                               |
|------------------------------------------------|-----------------------------------------------|
| `GET /`, `GET /about`, `GET /contact`          | 200                                           |
| `GET /style.css`                               | 200, CSS file                                 |
| `GET /search?q=Inception`                      | 200, shows the Inception card                 |
| `GET /search?q=abcxyz`                         | 200, "No titles found"                        |
| `GET /search`, `GET /search?q=`                | 400                                           |
| `GET /item/1` ... `GET /item/6`                | 200, shows the ID and title details           |
| `POST /contact` with valid data                | 200, message saved                            |
| `POST /contact` a second time                  | 200, the first message is kept                |
| `POST /contact` with a missing or empty field  | 400                                           |
| `POST /contact` with a name like `Al` or `A1!`  | 400                                           |
| `POST /contact` with an invalid email          | 400                                           |
| `POST /contact` when the JSON file is damaged  | 500, the file is not overwritten              |
| `GET /unknown`                                 | 404, `404.html`                               |
| Any request                                    | Method and URL are printed in the terminal    |
