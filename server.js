const express = require('express');
const app = express();

// Read the greeting from the environment variable
const greeting = process.env.GREETING || 'Hello from your deployed app!';

// API route
app.get('/api/message', (req, res) => {
    res.json({
        message: greeting
    });
});

// Use Render's assigned port
const PORT = process.env.PORT || 3000;

app.listen(PORT, () => {
    console.log(`Server is running on port ${PORT}`);
});
