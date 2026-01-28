const express = require('express');
const router = express.Router();
const { getMeasurements, getMetrics } = require('../controllers/measurementController');

router.get('/measurements', getMeasurements);
router.get('/measurements/metrics', getMetrics);

module.exports = router;
