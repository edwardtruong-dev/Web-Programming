# Personal Portfolio — Truong Phat Thuan (Edward)

Final project for the Web Programming course at Gachon University International College (Department of Computer Engineering).

- **Name:** Truong Phat Thuan (Edward)
- **Student ID:** 202637542
- **Team:** Team 22 (Solo)
- **GitHub Repository:** https://github.com/edwardtruong-dev/Web-Programming
- **Live Website:** https://edwardtruong-dev.github.io/Web-Programming/

## About This Project

This is my personal portfolio website built with pure HTML5, CSS3, and Vanilla JavaScript without external CSS or JS frameworks. I designed it to present my background, technical skills, featured coursework projects, and small interactive front-end modules that I practiced during the semester.

## Main Features

- **Hero & About:** Short introduction about my major, background, and profile photo.
- **Technical Domains Search:** Live search bar that filters skill cards by title or description and highlights matching keywords in the card titles.
- **Featured Projects:** Filterable project cards (`All`, `React`, `Node`, `CSS`, `HTML/JS`) linking directly to live standalone demo pages.
- **Interactive Lab:**
  - **Personal Task Manager:** Adds and deletes tasks safely using DOM nodes with `localStorage` persistence.
  - **Developer Joke Fetcher:** Fetches random jokes using `fetch()` and `async/await` with a backup API fallback and a saved favourites list.
  - **Counter & Word Counter:** Number counter with Undo history (showing the 5 most recent values) and a live word/character counter.
  - **Shopping Cart:** Adds items, adjusts quantities, and calculates the subtotal in KRW.
- **Contact & Student Registration Forms:**
  - Direct contact form with submit-time validation (blocking blank/whitespace-only inputs and invalid email formats).
  - Student registration form with real-time JavaScript validation, password matching check, and accessible error messages.
- **Coursework Archive & Custom 404:** Direct links to standalone lab pages from Weeks 6–12, plus a custom `404.html` page for broken routes on GitHub Pages. Earlier basic HTML/CSS folders (`week2`–`Week4`) are kept in the repository for reference.
- **Dark / Light Mode:** Theme toggle button in the navigation bar that remembers the selected preference.

## Accessibility & Performance Improvements

Using Chrome DevTools Lighthouse on this portfolio, I applied several targeted fixes (skip-to-content link, semantic HTML5 landmarks, WCAG AA color contrast in both Light and Dark themes, `defer` script loading, explicit image `width`/`height`, and native `loading="lazy"` for below-the-fold content):

- **Accessibility:** 82 -> 100
- **Performance:** 78 -> 98

## Project Structure

```text
.
├── index.html          # Main portfolio page
├── style.css           # Styles, responsive layout, and dark/light theme variables
├── script.js           # Search, filters, API fetch, cart state, and form validation
├── 404.html            # Custom 404 error page for GitHub Pages
├── avatar.jpg          # Profile picture
├── README.md           # Project overview
├── week2/              # Basic HTML/CSS exercises
├── week3_1/            # Semantic HTML & CSS labs
├── week3-2/            # Responsive layout exercises
├── Week4/              # CSS Flexbox & Grid labs
├── week6/              # Registration form & Fetch API joke fetcher
├── Week7/              # Web accessibility labs
├── Week8/              # Web performance & image optimization labs
├── Week9/              # Git & GitHub Pages deployment labs
├── Week11/             # React props & gallery exercises
└── Week12/             # React useState counter & shopping cart exercises