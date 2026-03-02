import { getSentimentInsights } from '../ai';

describe('AI Service', () => {
    const originalEnv = process.env;

    beforeEach(() => {
        jest.resetModules();
        process.env = { ...originalEnv };
    });

    afterAll(() => {
        process.env = originalEnv;
    });

    it('should return mock insights when API keys are not provided', async () => {
        delete process.env.OPENAI_API_KEY;
        delete process.env.GEMINI_API_KEY;

        const reviews = ['Great movie!', 'Okay movie.'];
        const result = await getSentimentInsights(reviews);

        expect(result.classification).toBeDefined();
        expect(result.summary).toContain('Based on the audience reviews');
    });

    it('should return mock insights if no reviews are provided', async () => {
        process.env.OPENAI_API_KEY = 'mock_key';

        const result = await getSentimentInsights([]);

        expect(result.classification).toBeDefined();
    });

    it('should use the Gemini mock path if GEMINI_API_KEY is present', async () => {
        process.env.GEMINI_API_KEY = 'mock_key';
        const reviews = ['Test'];

        const result = await getSentimentInsights(reviews);
        expect(result.summary).toContain('Gemini');
    });
});
