"use client";

import { useState } from "react";
import SearchBox from "@/components/SearchBox";
import MovieCard from "@/components/MovieCard";
import SentimentInsights from "@/components/SentimentInsights";
import styles from "./page.module.css";
import { MovieDetails } from "@/services/tmdb";
import { SentimentInsights as InsightsType } from "@/services/ai";

export default function Home() {
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [movie, setMovie] = useState<MovieDetails | null>(null);
  const [insights, setInsights] = useState<InsightsType | null>(null);

  const fetchMovieData = async (id: string) => {
    setLoading(true);
    setError("");
    setMovie(null);
    setInsights(null);

    try {
      const response = await fetch(`/api/movie?id=${id}`);
      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.error || "Failed to fetch data");
      }

      setMovie(data.movie);
      setInsights(data.insights);
    } catch (err: any) {
      setError(err.message || "An unexpected error occurred");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="container">
      <header className={styles.header}>
        <h1 className="heading-gradient animate-fade-in">Movie Insights</h1>
        <p className={`text-muted animate-fade-in ${styles.subtitle}`}>
          Enter an IMDb ID to analyze audience sentiment and see movie details.
        </p>
      </header>

      <main className={styles.main}>
        <section className={styles.searchSection}>
          <SearchBox onSearch={fetchMovieData} isLoading={loading} />
        </section>

        {error && (
          <div className={`${styles.errorAlert} glass-panel animate-fade-in`}>
            ⚠️ {error}
          </div>
        )}

        <section className={styles.resultsSection}>
          {movie && <MovieCard movie={movie} />}
          {insights && <SentimentInsights insights={insights} />}
        </section>
      </main>

      <footer className={styles.footer}>
        <p className="text-muted text-sm">
          Powered by TMDB & AI Sentiment Analysis. Created for demonstration out of passion.
        </p>
      </footer>
    </div>
  );
}
