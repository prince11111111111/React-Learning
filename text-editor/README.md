# TextEditor

**TextEditor** is a React-based text utility web application that lets you analyze and modify text quickly. It was built as a first React project to practice core concepts including components, props, `useState`, `useEffect`, and client-side routing.

## Features

- **Case Conversion:** Convert text to `UPPER CASE` or `lower case` with one click.
- **Remove Extra Spaces:** Clean up unnecessary whitespace in your text.
- **Email Extractor:** Automatically find and extract email addresses from the entered text using regex.
- **Clear Text:** Reset the input box instantly.
- **Live Text Summary & Reading Time:** View real-time word and character counts along with an estimated reading time (in minutes and seconds).
- **Text Preview:** Displays a live preview of your current text below the controls.
- **Dark / Light Mode Toggle:** Switch between dark and light themes dynamically using Bootstrap's `data-bs-theme` attribute.
- **Auto-Dismissing Alerts:** Shows feedback notifications whenever you perform an action or toggle the theme.
- **Multi-Page Navigation:** Navigate between **Home**, **About Us**, and **Help** using React Router without reloading the page.

## Pages

- **Home (`/` and `/home`):** Main text editor workspace with all text manipulation tools, summary metrics, and live preview.
- **About Us (`/about`):** Accordion-based overview covering what TextEditor is, why it was built, and information about the developer.
- **Help (`/help`):** Contact information (`princenegi8826@gmail.com`).

## Tech Stack

- **React** (`useState`, `useEffect`)
- **React Router** (`BrowserRouter`, `Routes`, `Route`, `Link`)
- **Bootstrap 5 & Bootstrap Icons** (layout, buttons, alerts, and light/dark theming)
- **Create React App**

## Getting Started

1. Clone the repository and navigate into the project folder:
   ```bash
   git clone [https://github.com/prince11111111111/React-Learning.git](https://github.com/prince11111111111/React-Learning.git)
   cd React-Learning/text-editor
   ```

2. Install dependencies:
   ```bash
   npm install
   ```

3. Run the app locally:
   ```bash
   npm start
   ```
   Open [http://localhost:3000](http://localhost:3000) to view it in your browser.

### Available Scripts

- `npm start` — Runs the app in development mode with live reloading.
- `npm test` — Launches the test runner in interactive watch mode.
- `npm run build` — Builds the production-ready app into the `build` folder.

## Author

**Prince Negi** — Final-year B.Tech CSE student at VIT Bhopal.  
Contact: [princenegi8826@gmail.com](mailto:princenegi8826@gmail.com)