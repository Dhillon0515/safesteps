const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');

// Import the Blueprint we just created
const SafetyPoint = require('./models/SafetyPoint');

const app = express();
app.use(express.json());
app.use(cors());

// --- DATABASE CONNECTION (Local) ---
mongoose.connect("mongodb://127.0.0.1:27017/safesteps")
  .then(() => console.log("✅ LOCAL DATABASE CONNECTED!"))
  .catch((err) => console.log(err));

// --- API ROUTES ---

// 1. SAVE a new Report (The "Post" command)
app.post('/api/safety', async (req, res) => {
    try {
        const newPoint = new SafetyPoint(req.body);
        const savedPoint = await newPoint.save();
        res.status(201).json(savedPoint);
        console.log("📝 New Report Saved:", savedPoint.title);
    } catch (err) {
      console.error("DATABASE ERROR:", err); // <-- ADD THIS LINE
      res.status(500).json({ message: "Error saving report to database." });
}
});

// 2. FIND reports nearby (The "Advanced" command)
app.get('/api/safety/nearby', async (req, res) => {
    const { lat, lng } = req.query;
    try {
        const points = await SafetyPoint.find({
            location: {
                $near: {
                    $geometry: { type: "Point", coordinates: [parseFloat(lng), parseFloat(lat)] },
                    $maxDistance: 5000 // Search within 5km
                }
            }
        });
        res.json(points);
    } catch (err) {
        res.status(500).json(err);
    }
});

const PORT = 5000;
app.listen(PORT, () => { console.log(`Server running on Port ${PORT}`); });