# Rick and Morty Explorer

A multi-page React app that lets you browse Rick and Morty characters using a real, public API, with proper loading/error handling, accessibility, and a validated form.

Built as part of the CodingAtom Web Development Internship assessment.

## Live Demo

[Add your deployed link here if you have one, otherwise remove this section]

## Tech Stack

- **React** (with Vite as the build tool)
- **React Router** for client-side routing
- **Rick and Morty API** (https://rickandmortyapi.com) as the data source — free, public, no API key required

## Features

- 4 routes sharing a common layout: Home, Character List, Character Detail, and a Form
- Live data fetching with explicit loading, empty, error, and success states
- Request cancellation on route change (AbortController) and retry-on-failure
- An error boundary to catch unexpected crashes gracefully
- A client-side form (favorite character submission) with validation and a pending/submitting state
- Fully responsive layout (320px and up), keyboard-accessible, with focus moved to the heading on every route change
- Lighthouse scores: 100 Accessibility, 100 Performance (tested on the production build)

## Getting Started

### Prerequisites

- [Node.js](https://nodejs.org) (LTS version) installed on your machine

### Setup

1. Clone the repository:

git clone https://github.com/UmmeAbbiha/Project.git
cd Project


2. Install dependencies:

npm install


3. Run the development server:

npm run dev


4. Open the local URL shown in the terminal (usually `http://localhost:5173`) in your browser.

### Building for production

npm run build
npm run preview


This creates an optimized build and serves it locally so you can test real-world performance (this is also how the Lighthouse audit was run, since the dev server is intentionally unoptimized).

## Project Structure

src/
pages/ → Home, List, Detail, and Form page components
Layout.jsx → shared nav/layout wrapping all routes
ErrorBoundary.jsx → catches unexpected render errors
main.jsx → route definitions


## Key Decisions

- **Data source:** Chose the Rick and Morty API over a mock/placeholder API because it returns real, readable English content (character names, images, status) rather than Lorem Ipsum text, which made the app more presentable for a demo.
- **Styling approach:** Used inline styles rather than a CSS framework to keep the project dependency-light and easy to review, given the scope of this assessment.
- **Form purpose:** The form was themed around "submit your favorite character" instead of a generic sign-up, to tie it thematically to the rest of the app.
- **Error handling:** Each data-fetching page (List, Detail) manages its own loading/error/retry state locally, while a top-level ErrorBoundary catches anything unexpected that slips through, so the app never shows a blank crash screen.

## What I'd Improve With More Time

- Add pagination on the character list instead of loading all results at once
- Add unit tests for the validation logic
- Persist form submissions somewhere real (currently simulated with a timeout)
