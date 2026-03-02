import { getMovieDetails } from '../tmdb';

// Mock the global fetch function
const unmockedFetch = global.fetch;

describe('TMDB Service', () => {
    const originalEnv = process.env;

    beforeEach(() => {
        jest.resetModules();
        process.env = { ...originalEnv };
        global.fetch = jest.fn();
    });

    afterAll(() => {
        process.env = originalEnv;
        global.fetch = unmockedFetch;
    });

    it('should return mock data when TMDB_API_KEY is not provided', async () => {
        delete process.env.TMDB_API_KEY;

        const result = await getMovieDetails('tt0133093');

        expect(result.id).toBe('tt0133093');
        expect(result.title).toBe('The Matrix');
        expect(result.cast.length).toBeGreaterThan(0);
        expect(global.fetch).not.toHaveBeenCalled();
    });

    it('should return default fallback if IMDb ID is not in mock data and NO key provided', async () => {
        delete process.env.TMDB_API_KEY;
        const unknownId = 'tt9999999';

        const result = await getMovieDetails(unknownId);

        expect(result.id).toBe(unknownId);
        expect(result.title).toContain('Mock Movie');
        expect(global.fetch).not.toHaveBeenCalled();
    });

    it('should attempt to fetch data when TMDB_API_KEY is provided', async () => {
        process.env.TMDB_API_KEY = 'valid_key';

        // Setup a failed mock fetch to trigger the catch block fallback
        (global.fetch as jest.Mock).mockRejectedValueOnce(new Error('Network error'));

        const result = await getMovieDetails('tt0133093');

        // Even on error, it should just fallback to the mock safely
        expect(global.fetch).toHaveBeenCalledTimes(1);
        expect(result.id).toBe('tt0133093');
        expect(result.title).toBe('The Matrix');
    });
});
