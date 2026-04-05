# EcoSentinel: Advanced Geospatial Monitoring & Coastal Decision Support

EcoSentinel is a comprehensive, multi-tier intelligence ecosystem designed for high-fidelity environmental monitoring and predictive risk assessment across coastal regions. By unifying live telemetry, historical baselines, and autonomous analytic pipelines, EcoSentinel provides a robust platform for environmental policy support and disaster mitigation.

## 🏗️ Project Architecture

The EcoSentinel ecosystem is structured into three primary operational layers:

1.  **Geospatial Intelligence Engine (Backend)**: A high-performance FastAPI server managing the data ingestion, STL decomposition, and predictive modeling for 8 distinct coastal zones.
2.  **Collaborative Monitoring Portal (Dynamic Dashboard)**: A premium, glassmorphism-based interface for real-time data visualization, incident reporting, and "What-If" scenario simulations.
3.  **Static Intelligence Simulation (Vercel Build)**: A 100% self-contained, high-fidelity mock version of the ecosystem designed for rapid deployment and demonstration without server management.

## 📁 Repository Structure

```text
.
├── landing-page/            # Professional informational portal
├── backend/                  # The core Intelligence Engine & Live Dashboard
│   ├── agents/               # 9 Autonomous Logic Modules (Analysis, Cascade, Impact, etc.)
│   ├── data/                 # Local data lake and trained analytical models
│   └── frontend/             # The compiled dashboard interface
├── project-vercel-version/   # Static deployment build (Mock Mode enabled)
├── build_mocks.py           # Snapshot utility for generating simulation data
└── render.yaml              # Cloud infrastructure configuration (Blueprint)
```

---

## 🚀 Master Setup — From Scratch

To launch the complete EcoSentinel ecosystem on your local machine, follow these steps:

### 1. Prerequisites
- **Python 3.10 or higher**
- **pip** (Python Package Manager)
- **Node.js** (Only required for the Vercel CLI deployment)

### 2. Environment Initialization
Clone the repository and navigate to the backend directory:
```bash
git clone https://github.com/TanmayMahajan26/Ecosentinel.git
cd Ecosentinel/backend
```

Create a virtual environment and install the analytic dependencies:
```bash
python -m venv venv
source venv/Scripts/activate  # On Windows use: .\venv\Scripts\activate
pip install -r requirements.txt
```

### 3. Configuration
Copy the environment template and configure your local settings:
```bash
cp .env.example .env
```
Open `.env` and fill in the following:
- `GEMINI_API_KEY`: Required for the Contextual Logic Engine (obtain from Google AI Studio).
- `TELEGRAM_BOT_TOKEN / CHAT_ID`: (Optional) For remote telemetry alerts.

### 4. Bootstrapping the Intelligence Engine
Run the primary engine. On the first launch, it will automatically:
- Generate a **90-day synthetic baseline** (~19,000 readings).
- Train **Predictive Analytics Models** (STL & Isolation Forest) for each zone.
- Initiate live data streams from **NOAA, Open-Meteo, and OpenAQ**.

```bash
python main.py
```

### 5. Accessing the Ecosystem
| Component | Local URL |
|-----------|-----------|
| **Informational Portal** | [http://localhost:8000/](http://localhost:8000/) |
| **Live Monitoring Dashboard** | [http://localhost:8000/app](http://localhost:8000/app) |
| **Technical Documentation (Swagger)** | [http://localhost:8000/docs](http://localhost:8000/docs) |

---

## 📡 Feature Deep-Dive

### Autonomous Analytic Pipeline
The system utilizes 9 specialized modules to process data in a continuous logical chain:
- **Baseline Synthesis**: Establishes normative values for environmental parameters.
- **Anomaly Detection**: Pinpoints extreme deviations using cross-parameter correlation.
- **Root Cause Analysis**: Probabilistically attributes the drivers of detected anomalies.
- **Economic Impact Estimation**: Quantifies damages in ₹ Crore across fishing, shipping, and tourism sectors.
- **Cascade Modeling**: Predicts the propagation of risks based on oceanic current adjacency.

### Scenario Simulation (War Room)
The "What-If" engine allows operators to adjust 5 environmental variables (SST, Chlorophyll, pH, etc.) to visualize potential ecological collapses and economic impacts before they occur in reality.

### Automated Incident Management
Every validated alert is converted into a structured, serialized Incident Report (IR-2026-XXXX), ready for archival and review by environmental policymakers.

---

## 📄 License & Attribution
- Built for high-stakes environmental monitoring and preservation.
- Licensed under the [MIT License](LICENSE).
- Powered by **Open Data** (NOAA, NASA, Open-Meteo).
