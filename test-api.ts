import { getSentimentInsights } from './src/services/ai';
import { getMovieDetails } from './src/services/tmdb';

async function test() {
    console.log('Testing TMDB...');
    try {
        const movie = await getMovieDetails('tt0110912'); // Pulp Fiction
        console.log('TMDB Success:', movie.title);
    } catch (e: any) {
        console.error('TMDB Error:', e.message);
    }

    console.log('\nTesting OpenAI...');
    try {
        const insights = await getSentimentInsights(['Great movie!', 'Awesome']);
        console.log('OpenAI Success:', insights);
    } catch (e: any) {
        console.error('OpenAI Error:', e.message);
    }
}

test();
