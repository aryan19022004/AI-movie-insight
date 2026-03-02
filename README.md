# IMDb Movie Insights App

A web application that takes an IMDb movie ID (e.g., `tt0133093`) and presents a sleek, modern, glassmorphism-inspired UI with the movie's metadata (poster, cast, release year, rating, plot) and an AI-generated summary of audience sentiment.

## Core Features
- Lookup IMDb ID to retrieve real movie data (via TMDB).
- Display a beautifully styled, responsive UI in dark-mode.
- Leverage AI (mocked or real via configurable API keys) to summarize audience sentiment.

---

## 🚀 Setup Instructions

### Prerequisites
- Node.js 18+
- npm (Node Package Manager)

### Installation
1. Clone or download this project to your local machine.
2. Navigate to the project directory:
   ```bash
   cd movie-insights
   ```
3. Install dependencies:
   ```bash
   npm install
   ```

### Configuration (Optional)
The application works out-of-the-box with **mock data falling back automatically** if API keys are missing. For real data, create a `.env.local` file at the root:
```env
# Optional: Get from https://www.themoviedb.org/documentation/api
TMDB_API_KEY=your_tmdb_api_key

# Optional (either one works)
GEMINI_API_KEY=your_gemini_key
OPENAI_API_KEY=your_openai_key
```

### Running the App
Start the development server:
```bash
npm run dev
```
Open [http://localhost:3000](http://localhost:3000) with your browser.

### Testing
To run the Jest unit tests:
```bash
npm test
```

---

## 🛠️ Tech Stack & Rationale

- **Framework**: **Next.js (App Router)** & **React 19**
  - *Rationale*: Aligns with the company's focus on scalable web apps. Next.js provides built-in API routes (`/api/movie`), removing the need to spin up a separate Express/Node.js backend, reducing structural overhead.
- **Styling**: **Vanilla CSS (CSS Modules)**
  - *Rationale*: Kept raw CSS design specifically to satisfy the prompt's condition while focusing on modern best practices (CSS variables, responsive media queries, backdrop-filters for glassmorphism). It guarantees high performance, modularity, and no global pollution.
- **Backend Integrations**: **TMDB API & Mock Services**
  - *Rationale*: The IMDb direct API ecosystem is either paid or difficult to access cleanly without scraping; TMDB provides an official `/find/{imdb_id}` endpoint that seamlessly links IMDb IDs with cast and reviews.
- **Testing**: **Jest**
  - *Rationale*: The industry-standard testing framework for Node.js and React environments suitable for asserting core data-transformation business logic.

---

## 📌 Assumptions & Constraints
1. **API Keys Not Provided Initially**: To ensure the project builds and functions without user friction, the backend services gracefully fall back to a rich set of dummy mock data if `.env` keys are missing or invalid.
2. **Review Data Limitation**: To ensure fast AI generation times and to respect token limits, a limited sample size of up to 10 reviews is sent to the AI service rather than entire web-page scrapes.
3. **Vanilla CSS Requirement**: Tailwind was avoided. Complex animations and UI layouts are written natively with clean, semantic markup.
