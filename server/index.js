const express = require('express');
const cors = require('cors');
const path = require('path');
require('dotenv').config();

const { fetchHeatIntelligence, generateHeatmapGrid, US_CITIES_BASELINE } = require('./me');
const { processAgentQuery } = require('./agentLogic');

const app = express();
const PORT = process.env.PORT || 5000;

app.use(cors());
app.use(express.json());

// API Status & Health Check Endpoint
app.get('/api/health', (req, res) => {
  res.json({
    status: 'online',
    system: 'ThermoSentinel AI Server',
    fortyguardApiKeyConfigured: !!process.env.FORTYGUARD_API_KEY,
    fortyguardApiUrl: process.env.FORTYGUARD_API_URL || 'https://docs-api.fortyguard.com/docs',
    timestamp: new Date().toISOString()
  });
});

// Endpoint 1: FortyGuard Heat Intelligence Proxy (2m street level temp, 20m² resolution)
app.post('/api/fortyguard/heat-intelligence', async (req, res) => {
  const { location = 'Phoenix, AZ' } = req.body;
  try {
    const result = await fetchHeatIntelligence(location);
    res.json(result);
  } catch (error) {
    res.status(500).json({ status: 'error', message: error.message });
  }
});

// Endpoint 2: FortyGuard Heatmap Grid Proxy
app.get('/api/fortyguard/heatmap', (req, res) => {
  const city = req.query.city || 'Phoenix, AZ';
  const grid = generateHeatmapGrid(city);
  res.json(grid);
});

// Endpoint 3: Track 6 Agentic Query Execution Engine
app.post('/api/agent/query', async (req, res) => {
  const { query, city = 'Phoenix, AZ' } = req.body;
  if (!query) {
    return res.status(400).json({ error: 'Query parameter is required' });
  }
  try {
    const report = await processAgentQuery(query, city);
    res.json(report);
  } catch (error) {
    res.status(500).json({ status: 'error', message: error.message });
  }
});

// Endpoint 4: Supported US Cities Baseline
app.get('/api/fortyguard/cities', (req, res) => {
  res.json({
    supportedCoverage: 'United States Only',
    cities: Object.keys(US_CITIES_BASELINE).map(key => ({
      name: key,
      ...US_CITIES_BASELINE[key]
    }))
  });
});

// Serve static frontend in production if built
if (process.env.NODE_ENV === 'production') {
  app.use(express.static(path.join(__dirname, '../client/dist')));
  app.get('*', (req, res) => {
    res.sendFile(path.resolve(__dirname, '../client', 'dist', 'index.html'));
  });
}

if (process.env.NODE_ENV !== 'production' && !process.env.VERCEL) {
  app.listen(PORT, () => {
    console.log(`[ThermoSentinel AI] Server running on http://localhost:${PORT}`);
  });
}

module.exports = app;
