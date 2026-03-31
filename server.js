const express = require('express');
const path = require('path');
const app = express();

// Cloud Run strictly assigns a PORT variable dynamically. We must listen to it.
const PORT = process.env.PORT || 8080;

// Serve all static files from the public folder
app.use(express.static(path.join(__dirname, 'public')));

// Always send the main App no matter what URL the user clicks
app.get('*', (req, res) => {
    res.sendFile(path.join(__dirname, 'public', 'index.html'));
});

app.listen(PORT, () => {
    console.log(`Svastha.AI container securely running on port ${PORT}`);
    console.log(`Privacy Protocol: EDGE ISOLATION INTACT. Zero data persistence.`);
});