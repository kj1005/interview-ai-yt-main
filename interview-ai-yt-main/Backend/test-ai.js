require('dotenv').config();
const aiService = require('./src/services/ai.service');

async function test() {
    try {
        console.log('Testing evaluateAnswer...');
        const result = await aiService.evaluateAnswer('What is React?', 'A UI library', 'A library for building UI');
        console.log('Success:', result);
    } catch (error) {
        console.error('Error in evaluateAnswer:', error);
    }
}

test();
