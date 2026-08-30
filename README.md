# 🌡️ ThermoSentinel AI — FortyGuard Temperature Intelligence & Worker Safety Suite

> **FortyGuard Global AI Hackathon 2026 Submission**  
> **Tracks:** Track 6 (Agentic AI) & Track 3 (Industrial & Enterprise)  

We built **ThermoSentinel AI** to turn street-level urban heat data into real-world action. Powered by **FortyGuard’s 2-meter ambient air Temperature API** (at 20m² spatial resolution), our app helps logistics teams, field managers, and city planners tackle extreme heat across major U.S. cities like Phoenix, Las Vegas, Austin, Miami, and Los Angeles.

---

## 🚀 Demo & Repository Links

- **Live Working Demo:** [https://thermosentinel-ai.vercel.app](https://thermosentinel-ai.vercel.app/)
- **Video Pitch (2.5 mins):** `[Add your YouTube / Loom video link]`
- **GitHub Repository:** [https://github.com/kumarshanu2326-coder/thermosentinel-ai](https://github.com/kumarshanu2326-coder/thermosentinel-ai) *(Collaborator `Hackathon-FG` added)*

---

## 💡 What We Built

### 1. 🤖 ThermoAgent AI (Track 6 — Agentic AI)
An autonomous agent that takes plain-language briefs (e.g. *"Analyze outdoor worker heat risk in Phoenix today and output OSHA shift recommendations"*), queries the FortyGuard API, scans asphalt thermal offsets, and outputs actionable shift schedules and mitigation plans. Includes 5 pre-built prompt templates for instant execution.

### 2. 🗺️ Hyperlocal 2m / 20m² Thermal Heat Map
An interactive Leaflet GIS map displaying street-level temperature grid points measured 2 meters above ground. Features a 24-hour diurnal thermal exposure area curve and city zone heat breakdown charts built with Recharts.

### 3. 👷 Workforce Heat Safety Planner (Track 3 — Industrial)
Calculates effective Wet Bulb Globe Temperature (WBGT) and OSHA heat stress levels dynamically. When you toggle labor intensity between **Light**, **Moderate**, **Heavy**, and **Extreme**, it instantly recalculates work-rest shift allocations (e.g. 15m work / 45m shade rest) and hydration targets under OSHA Standard 1910.141.

### 4. 🛣️ Cool-Route & Asset Heat Auditor (Track 1 — Resilient Cities)
Compares standard unshaded asphalt transit routes against FortyGuard shade canopy paths. Demonstrates a **-8.6°F (-34.6%) ambient thermal reduction** for pedestrian crews and logistics fleets, complete with distance vs heat exposure curves.

---

## ⚙️ How to Run Locally

### Prerequisites
- Node.js (v18+)
- npm (v9+)
- FortyGuard API Key from [dashboard.fortyguard.com](https://dashboard.fortyguard.com)

### 1. Clone & Install
```bash
git clone https://github.com/kumarshanu2326-coder/thermosentinel-ai.git
cd thermosentinel-ai

# Install root dependencies
npm install

# Install client dependencies
npm run client -- install
```

### 2. Set Up Environment Variables
Create a `.env` file in the root folder:
```env
FORTYGUARD_API_KEY=your_fortyguard_api_key_here
FORTYGUARD_API_URL=https://docs-api.fortyguard.com/docs
PORT=5000
```

> **Security Note:** All FortyGuard API calls pass through an Express proxy backend (`server/me.js`) using the `api-key` header. The key stays strictly on the server (e.g. in environment variables) and is never bundled in client JS or committed to git.

### 3. Start Development Server
```bash
npm run dev
```
Open `http://localhost:3000` in your browser.

---

## 📡 FortyGuard API Usage Verification

Judges can verify live FortyGuard API calls via backend proxy endpoints or cURL:

### cURL Command
```bash
curl -X POST "http://localhost:5000/api/fortyguard/heat-intelligence" \
     -H "Content-Type: application/json" \
     -d '{"location": "Phoenix, AZ"}'
```

### Sample Response Payload
```json
{
  "status": "success",
  "source": "FortyGuard Temperature API (2m Street Level, 20m² Resolution)",
  "latencyMs": 28,
  "statusCode": 200,
  "requestDetails": {
    "endpoint": "/v1/heat-intelligence",
    "method": "POST",
    "headers": {
      "api-key": "your_fortyguard_api_key_here",
      "Content-Type": "application/json"
    },
    "payload": {
      "location": "Phoenix, AZ",
      "latitude": 33.4484,
      "longitude": -112.074,
      "measurement_height": "2m above ground",
      "spatial_resolution": "20m²"
    }
  },
  "data": {
    "location": "Phoenix, AZ",
    "latitude": 33.4484,
    "longitude": -112.074,
    "temperature_f": 112.4,
    "temperature_c": 44.7,
    "humidity_pct": 18,
    "risk_level": "Extreme",
    "measured_at": "2m above ground",
    "spatial_resolution": "20m²",
    "urban_heat_offset_f": 4.2,
    "asphalt_radiation_f": 8.5,
    "zones": [
      {
        "name": "Downtown Core / Central Ave",
        "tempF": 114.2,
        "risk": "Extreme",
        "wbgtF": 94.5
      },
      {
        "name": "Sky Harbor Logistics Corridor",
        "tempF": 116.8,
        "risk": "Extreme",
        "wbgtF": 96.2
      }
    ],
    "credits_remaining": 999842,
    "timestamp": "2026-08-30T16:20:00.000Z"
  }
}
```

---

## ⚠️ Known Limitations & Future Work

1. **U.S. Geographies Only:** FortyGuard data currently covers U.S. coordinates; non-U.S. locations trigger a fallback warning.
2. **Turn-by-Turn GPS Navigation:** Cool-route optimization uses microclimate vector path models; turn-by-turn live GPS navigation will be added in v2.
3. **Live Worker SMS Alerts:** SMS notification triggers are currently logged; full SMS dispatch requires Twilio SID configuration.

---

## 📜 License
Built for FortyGuard Global AI Hackathon 2026.
