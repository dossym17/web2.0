// Helper for opening a page with Live Server in VS Code.
// Live Server only shows files like /views/about.html. Movie cards, search,
// item pages and the form need Express.
// - Express is running: we open the same page there.
// - Express is not running: the menu links open the files in /views/,
//   and a note tells how to start the server.
const EXPRESS_URL = 'http://localhost:3000';
const PAGES = { '/': 'index.html', '/about': 'about.html', '/contact': 'contact.html' };

function openInExpress() {
  const file = window.location.pathname.split('/').pop();
  const route = Object.keys(PAGES).find((key) => PAGES[key] === file) || '/';

  return fetch(EXPRESS_URL, { mode: 'no-cors' })
    .then(() => window.location.replace(EXPRESS_URL + route));
}

function showWithoutExpress() {
  document.querySelectorAll('a[href^="/"]').forEach((link) => {
    const file = PAGES[link.getAttribute('href')];
    if (file) {
      link.href = `/views/${file}`;
    }
  });

  const note = document.createElement('p');
  note.className = 'server-note';
  note.textContent = 'Express is not running: movie cards, search and the form are not available. Run "npm start" in the terminal, and this page will switch to the full site.';
  document.body.prepend(note);

  // Check again every 3 seconds, so the page switches when Express starts
  setInterval(() => openInExpress().catch(() => {}), 3000);
}

if (window.location.pathname.includes('/views/')) {
  openInExpress().catch(showWithoutExpress);
}
