const express = require('express');
const app = express();
const PORT = 3000;

// /home route
app.get('/home', (req, res) => {
    res.json({ message: "This is home page" });
});

// /contactus route
app.get('/contactus', (req, res) => {
    res.json({ message: "Contact us at contact@contact.com" });
});

// Bonus: /about route
app.get('/about', (req, res) => {
    res.json({ message: "Welcome to the About page!" });
});

app.listen(PORT, () => {
    console.log(`Server is running on http://localhost:${PORT}`);
});
