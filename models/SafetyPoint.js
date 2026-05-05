const mongoose = require('mongoose');

// This is the Blueprint
const SafetyPointSchema = new mongoose.Schema({
  title: {
    type: String,
    required: true
    // THE FIX: The 'enum' array has been removed. 
    // Now this field will accept 'road' or any other string you send from React!
  },
  description: String,
  safetyLevel: {
    type: String,
    enum: ['Safe', 'Unsafe', 'Caution'], // Green, Red, Yellow
    required: true
  },
  location: {
    type: {
      type: String, 
      enum: ['Point'], // It MUST be a GeoJSON Point
      default: 'Point',
      required: true
    },
    coordinates: {
      type: [Number], // [Longitude, Latitude]
      required: true
    }
  },
  createdAt: { type: Date, default: Date.now }
});

// --- THE SECRET SAUCE ---
// This line enables "Geospatial Searching" (Finding things nearby)
SafetyPointSchema.index({ location: "2dsphere" });

module.exports = mongoose.model('SafetyPoint', SafetyPointSchema);