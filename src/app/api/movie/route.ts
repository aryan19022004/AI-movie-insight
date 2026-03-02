import { NextResponse } from 'next/server';
import { getMovieDetails } from '@/services/tmdb';
import { getSentimentInsights } from '@/services/ai';

export async function GET(request: Request) {
    const { searchParams } = new URL(request.url);
    const imdbId = searchParams.get('id');

    if (!imdbId) {
        return NextResponse.json({ error: 'IMDb ID is required' }, { status: 400 });
    }

    // Basic IMDb ID format validation (e.g., tt1234567)
    if (!/^tt\d+$/.test(imdbId)) {
        return NextResponse.json({ error: 'Invalid IMDb ID format' }, { status: 400 });
    }

    try {
        const movieData = await getMovieDetails(imdbId);
        const insights = await getSentimentInsights(movieData.reviews);

        return NextResponse.json({
            movie: movieData,
            insights: insights
        });
    } catch (error) {
        console.error("API Error in /api/movie:", error);
        return NextResponse.json({ error: 'Failed to fetch movie data' }, { status: 500 });
    }
}
