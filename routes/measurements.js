const express = require('express');
const router = express.Router();
const { getMeasurements, getMetrics } = require('../controllers/measurementController');

router.get('/measurements', getMeasurements);
router.get('/measurements/metrics', getMetrics);

module.exports = router;

const Measurement = require('../models/Measurement');

router.post('/measurements', async (req, res) => {
  try {
    const measurement = new Measurement(req.body);
    await measurement.save();
    res.status(201).json(measurement);
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
});
