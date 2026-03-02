require('dotenv').config({ path: '.env.local' });
const { getSentimentInsights } = require('./src/services/ai.ts'); // Wait, require won't work with TS directly without ts-node.
