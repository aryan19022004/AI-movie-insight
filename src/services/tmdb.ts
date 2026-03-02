export type MovieDetails = {
    id: string;
    title: string;
    poster: string;
    releaseYear: string;
    rating: number;
    plot: string;
    cast: { name: string; character: string }[];
    reviews: string[];
};

const MOCK_DATA: Record<string, MovieDetails> = {
    'tt0133093': { // The Matrix
        id: 'tt0133093',
        title: 'The Matrix',
        poster: 'https://image.tmdb.org/t/p/w500/f89U3ADr1oiB1s9GkdPOEpXUk5H.jpg',
        releaseYear: '1999',
        rating: 8.7,
        plot: 'Set in the 22nd century, The Matrix tells the story of a computer hacker who joins a group of underground insurgents fighting the vast and powerful computers who now rule the earth.',
        cast: [
            { name: 'Keanu Reeves', character: 'Neo' },
            { name: 'Laurence Fishburne', character: 'Morpheus' },
            { name: 'Carrie-Anne Moss', character: 'Trinity' },
            { name: 'Hugo Weaving', character: 'Agent Smith' }
        ],
        reviews: [
            "A masterpiece of sci-fi cinema.",
            "Mind-bending action and profound philosophical themes.",
            "The special effects were groundbreaking."
        ]
    }
};

const getFallbackData = (imdbId: string): MovieDetails => {
    return MOCK_DATA[imdbId] || {
        id: imdbId,
        title: `Mock Movie (${imdbId})`,
        poster: 'https://placehold.co/500x750/1a1a1a/ffffff?text=Poster+Not+Found',
        releaseYear: '2025',
        rating: 7.5,
        plot: 'This is a mocked plot summary because no TMDB API key was provided or the API request failed.',
        cast: [
            { name: 'Actor 1', character: 'Character 1' },
            { name: 'Actor 2', character: 'Character 2' }
        ],
        reviews: [
            "I really enjoyed this movie!",
            "It was okay, but a bit too long.",
            "The pacing felt off, but the acting was strong."
        ]
    };
};

export async function getMovieDetails(imdbId: string): Promise<MovieDetails> {
    const tmdbKey = process.env.TMDB_API_KEY;
    const omdbKey = process.env.OMDB_API_KEY;

    if (!tmdbKey && !omdbKey) {
        console.warn("API KEYS NOT FOUND. USING MOCK DATA instead.");
        return getFallbackData(imdbId);
    }

    try {
        let movieData: Partial<MovieDetails> = {};

        // 1. Try OMDB First for fast, reliable data if key available
        if (omdbKey) {
            const omdbRes = await fetch(`https://www.omdbapi.com/?i=${imdbId}&apikey=${omdbKey}`);
            const omdbData = await omdbRes.json();

            if (omdbData.Response === "True") {
                movieData = {
                    id: imdbId,
                    title: omdbData.Title,
                    poster: omdbData.Poster !== "N/A" ? omdbData.Poster : 'https://placehold.co/500x750/1a1a1a/ffffff?text=Poster+Not+Found',
                    releaseYear: omdbData.Year,
                    rating: parseFloat(omdbData.imdbRating) || 0,
                    plot: omdbData.Plot,
                    cast: omdbData.Actors ? omdbData.Actors.split(', ').map((name: string) => ({ name, character: 'Unknown' })) : [],
                    reviews: []
                };
            }
        }

        // 2. Try TMDB for reviews (and as a fallback if OMDB didn't work)
        if (tmdbKey) {
            try {
                const findRes = await fetch(
                    `https://api.themoviedb.org/3/find/${imdbId}?external_source=imdb_id&api_key=${tmdbKey}`
                );
                const findData = await findRes.json();
                const movieResults = findData.movie_results;

                if (movieResults && movieResults.length > 0) {
                    const movie = movieResults[0];
                    const tmdbId = movie.id;

                    // Only fill missing data if OMDB failed
                    if (!movieData.title) {
                        movieData.id = imdbId;
                        movieData.title = movie.title || movie.original_title;
                        movieData.poster = movie.poster_path ? `https://image.tmdb.org/t/p/w500${movie.poster_path}` : 'https://placehold.co/500x750/1a1a1a/ffffff?text=Poster+Not+Found';
                        movieData.releaseYear = movie.release_date ? movie.release_date.split('-')[0] : 'Unknown';
                        movieData.rating = movie.vote_average || 0;
                        movieData.plot = movie.overview || 'No plot summary available.';

                        const creditsRes = await fetch(`https://api.themoviedb.org/3/movie/${tmdbId}/credits?api_key=${tmdbKey}`);
                        const creditsData = await creditsRes.json();
                        movieData.cast = creditsData.cast ? creditsData.cast.slice(0, 5).map((c: any) => ({ name: c.name, character: c.character })) : [];
                    }

                    // Always try to get reviews from TMDB since OMDB doesn't have them
                    const reviewsRes = await fetch(`https://api.themoviedb.org/3/movie/${tmdbId}/reviews?api_key=${tmdbKey}`);
                    const reviewsData = await reviewsRes.json();
                    movieData.reviews = reviewsData.results ? reviewsData.results.slice(0, 10).map((r: any) => r.content) : [];
                }
            } catch (tmdbErr) {
                console.error("TMDB fetch failed (maybe timeout), proceeding with what we have.", tmdbErr);
            }
        }

        // 3. Fallback reviews if TMDB failed/timed out
        if (!movieData.reviews || movieData.reviews.length === 0) {
            movieData.reviews = getFallbackData(imdbId).reviews;
        }

        if (!movieData.title) {
            throw new Error("Movie not found on OMDB or TMDB");
        }

        return movieData as MovieDetails;

    } catch (error) {
        console.error("Movie API Error, falling back to mock data", error);
        return getFallbackData(imdbId);
    }
}
