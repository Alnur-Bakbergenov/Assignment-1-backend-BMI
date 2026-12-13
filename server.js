const express = require('express');
const app = express();

const PORT = 3000;

// Middleware
app.use(express.urlencoded({ extended: true }));
app.use(express.json());

// Serve static files
app.use(express.static('public'));

// GET route
app.get('/', (req, res) => {
    res.sendFile(__dirname + '/public/index.html');
});

// POST route
app.post('/calculate-bmi', (req, res) => {
    const weight = Number(req.body.weight);
    const height = Number(req.body.height);

    // Validation
    if (
        req.body.weight === '' ||
        req.body.height === '' ||
        !Number.isFinite(weight) ||
        !Number.isFinite(height) ||
        weight <= 0 ||
        height <= 0
    ) {
        return res.status(400).json({
            error: 'Please enter valid positive numbers.'
        });
    }

    // BMI calculation
    const bmi = weight / (height * height);
    const roundedBMI = Number(bmi.toFixed(1));

    // BMI category
    let category;

    if (roundedBMI < 18.5) {
        category = 'Underweight';
    } else if (roundedBMI < 24.9) {
        category = 'Normal weight';
    } else if (roundedBMI < 29.9) {
        category = 'Overweight';
    } else {
        category = 'Obese';
    }

    res.json({
        bmi: roundedBMI,
        category: category
    });
});

// Start server
app.listen(PORT, () => {
    console.log(`Server is running at http://localhost:${PORT}`);
});
