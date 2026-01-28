const Measurement = require('../models/Measurement');

// Получение данных с фильтрацией
exports.getMeasurements = async (req, res) => {
  try {
    const { field, start_date, end_date } = req.query;

    if (!['field1', 'field2', 'field3'].includes(field)) {
      return res.status(400).json({ error: 'Invalid field name' });
    }

    const query = {};
    if (start_date && end_date) {
      query.timestamp = { $gte: new Date(start_date), $lte: new Date(end_date) };
    }

    const data = await Measurement.find(query).select(`timestamp ${field}`);
    res.json(data);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

// Метрики
exports.getMetrics = async (req, res) => {
  try {
    const { field } = req.query;

    if (!['field1', 'field2', 'field3'].includes(field)) {
      return res.status(400).json({ error: 'Invalid field name' });
    }

    const data = await Measurement.find().select(field);
    const values = data.map(d => d[field]);

    const avg = values.reduce((a, b) => a + b, 0) / values.length;
    const min = Math.min(...values);
    const max = Math.max(...values);
    const stdDev = Math.sqrt(values.map(v => Math.pow(v - avg, 2)).reduce((a, b) => a + b) / values.length);

    res.json({ average: avg, min, max, stdDev });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};
