const express = require('express');
const cors = require('cors');
const fetch = require('node-fetch');
const path = require('path');

const app = express();
const port = 3000;

// Enable CORS
app.use(cors());
app.use(express.json());

// Serve static files
app.use(express.static(path.join(__dirname)));

// Proxy endpoint for Gemini API
app.post('/api/chat', async (req, res) => {
    const GEMINI_API_KEY = 'AIzaSyAOH2QYsV0Xkvyv7ZiWCSxrYIu8KpDlFVo';
    const GEMINI_API_URL = `https://generativelanguage.googleapis.com/v1beta/models/gemini-2.0-flash:generateContent?key=${GEMINI_API_KEY}`;

    try {
        // Log the incoming request
        console.log('Received request:', req.body);

        // Validate the request
        if (!req.body.contents || !req.body.contents[0] || !req.body.contents[0].parts || !req.body.contents[0].parts[0].text) {
            throw new Error('Invalid request format');
        }

        // Prepare the request to Gemini API
        const geminiRequest = {
            contents: [{
                parts: [{
                    text: req.body.contents[0].parts[0].text
                }]
            }],
            generationConfig: {
                temperature: 0.7,
                maxOutputTokens: 150,
            },
            safetySettings: [
                {
                    category: "HARM_CATEGORY_HARASSMENT",
                    threshold: "BLOCK_MEDIUM_AND_ABOVE"
                },
                {
                    category: "HARM_CATEGORY_HATE_SPEECH",
                    threshold: "BLOCK_MEDIUM_AND_ABOVE"
                },
                {
                    category: "HARM_CATEGORY_SEXUALLY_EXPLICIT",
                    threshold: "BLOCK_MEDIUM_AND_ABOVE"
                },
                {
                    category: "HARM_CATEGORY_DANGEROUS_CONTENT",
                    threshold: "BLOCK_MEDIUM_AND_ABOVE"
                }
            ]
        };

        console.log('Sending request to Gemini API:', geminiRequest);

        // Make the request to Gemini API
        const response = await fetch(GEMINI_API_URL, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
            },
            body: JSON.stringify(geminiRequest)
        });

        // Log the response status
        console.log('Gemini API Response Status:', response.status);

        // Get the response data
        const data = await response.json();
        console.log('Gemini API Response:', data);

        // Check for API errors
        if (!response.ok) {
            throw new Error(`Gemini API error: ${response.status} ${JSON.stringify(data)}`);
        }

        // Validate the response format
        if (!data.candidates || !data.candidates[0] || !data.candidates[0].content) {
            throw new Error('Invalid response format from Gemini API');
        }

        // Send the response back to the client
        res.json(data);
    } catch (error) {
        console.error('Server Error:', error);
        res.status(500).json({
            error: 'Failed to process request',
            details: error.message
        });
    }
});

// Error handling middleware
app.use((err, req, res, next) => {
    console.error('Unhandled Error:', err);
    res.status(500).json({
        error: 'Internal Server Error',
        details: err.message
    });
});

app.listen(port, () => {
    console.log(`Server running at http://localhost:${port}`);
}); 