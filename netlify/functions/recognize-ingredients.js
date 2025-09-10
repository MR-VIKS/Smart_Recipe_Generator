exports.handler = async function(event) {
    // Only allow POST requests
    if (event.httpMethod !== 'POST') {
        return { statusCode: 405, body: 'Method Not Allowed' };
    }

    try {
        const { imageData } = JSON.parse(event.body);
        
        // Retrieve the secret API key from the environment variables
        const apiKey = process.env.GEMINI_API_KEY;

        if (!apiKey) {
            throw new Error("API key is not set in environment variables.");
        }

        const apiUrl = `https://generativelanguage.googleapis.com/v1beta/models/gemini-pro-vision:generateContent?key=${apiKey}`;

        const payload = {
            contents: [{
                parts: [
                    { text: "Identify the food ingredients in this image. List them as a single, comma-separated string. For example: 'chicken, tomato, onion'. If there are no recognizable ingredients, say 'None'." },
                    { inlineData: { mimeType: "image/jpeg", data: imageData } }
                ]
            }]
        };

        const response = await fetch(apiUrl, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify(payload)
        });

        if (!response.ok) {
            console.error("API request failed:", await response.text());
            return {
                statusCode: response.status,
                body: JSON.stringify({ error: 'Failed to fetch from Gemini API' })
            };
        }

        const result = await response.json();
        const text = result.candidates?.[0]?.content?.parts?.[0]?.text || 'No ingredients recognized.';

        return {
            statusCode: 200,
            body: JSON.stringify({ ingredients: text })
        };

    } catch (error) {
        console.error('Error in Netlify function:', error);
        return {
            statusCode: 500,
            body: JSON.stringify({ error: error.message })
        };
    }
};

