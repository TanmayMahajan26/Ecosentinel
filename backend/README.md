<div align="center">

  <h1>🌍 EcoSentinel — Geospatial Monitoring & Decision Support Engine</h1>
  <p><b>An Autonomous 9-Module Intelligence Pipeline for Coastal Environmental Analytics</b></p>

  <img src="https://img.shields.io/badge/Python-3.10%2B-3776AB?style=for-the-badge&logo=python&logoColor=white" alt="Python" />
  <img src="https://img.shields.io/badge/FastAPI-009688?style=for-the-badge&logo=fastapi&logoColor=white" alt="FastAPI" />
  <img src="https://img.shields.io/badge/SQLite-003B57?style=for-the-badge&logo=sqlite&logoColor=white" alt="SQLite" />
  <img src="https://img.shields.io/badge/License-MIT-yellow?style=for-the-badge" alt="License" />

</div>

---

## 📋 Technical Overview

EcoSentinel is a **full-stack environmental monitoring and decision-support system** designed to automate the ingestion, analysis, and interpretation of coastal geospatial data. It provides high-fidelity oversight for **8 critical Indian coastal zones**, leveraging STL decomposition and predictive analytic models to identify ecological anomalies in real-time.

The system orchestrates a **Unified 9-Module Pipeline** that processes raw data from global telemetry sources (NOAA, open-Meteo, OpenAQ, NASA) into actionable policy intelligence and risk assessments.

### Core Capabilities

| Capability | Technical Description |
|------------|-----------------------|
| 🔬 **Predictive Analytics** | Seasonal-Trend Decomposition (STL) + Isolation Forest on 90-day rolling baselines |
| 🧠 **Autonomous Modules** | 9 Specialized logic threads for Data, Analysis, Decision, Memory, Impact, and more |
| 🧪 **Scenario Simulation** | Interactive "What-If" engine for visualizing risk propagation and ecological collapse |
| 🔍 **Probabilistic Attribution** | Automatic root cause analysis of environmental anomalies |
| 💰 **Economic Impact Engine** | Quantified damage estimation in ₹ Crore for fishing, shipping, and tourism |
| 🔗 **Cascade Modeling** | Cross-zone propagate analysis based on oceanic current adjacency |
| 🌐 **Contextual Briefings** | Narrated intelligence summaries generated via Natural Language Inference |
| 🧬 **Adaptive Recalibration** | Memory-based threshold adjustment based on operator validation feedback |

---

## 🏗️ System Architecture

EcoSentinel's architecture is built on a modular "Blackboard" pattern, where specialized logic modules interact through a shared data state (SQLite/PostgreSQL).

```
┌─────────────────────────────────────────────────────────────┐
│                    DATA INGESTION                           │
│  ┌──────────────────┐    ┌──────────────────┐               │
│  │ Synthesis Module  │    │ Live Ingest Module│               │
│  │ 90-day baseline   │    │ NOAA · Open-Meteo │               │
│  │ generation        │    │ OpenAQ · NASA     │               │
│  └────────┬─────────┘    └────────┬─────────┘               │
│           └────────────┬──────────┘                          │
│                  ANALYSIS ENGINE                             │
│           ┌────────────▼─────────────┐                       │
│           │    Analytic Module        │                       │
│           │  STL → Anomaly Profiling  │                       │
│           │  → Holt-Winters Forecast  │                       │
│           └────────────┬─────────────┘                       │
│               INTELLIGENCE CORE                              │
│  ┌─────────────┐ ┌────▼────────┐ ┌──────────────┐          │
│  │ Memory Module │ │Decision Core │ │ Impact Module │          │
│  │ Self-tuning   │ │ 4D Scoring   │ │ Economic Calc │          │
│  └─────────────┘ └─────────────┘ └──────────────┘          │
│                  DISTRIBUTION                                │
│  ┌──────────────┐ ┌───────────────┐ ┌────────────────┐     │
│  │ Cascade Logic │ │ Info Interface │ │ Logic Narrative│     │
│  │ Flow modeling │ │ Root cause/sim │ │ Generation     │     │
│  └──────────────┘ └───────────────┘ └───────┬────────┘     │
│                                              │               │
│                                    ┌─────────▼──────────┐   │
│                                    │  Telemetry Bot      │   │
│                                    └────────────────────┘   │
└─────────────────────────────────────────────────────────────┘
```

---

## 🚀 Deployment — Running Locally

### 1. Prerequisites
- **Python 3.10+**
- **Google Cloud Key** — for Natural Language Inference (Gemini)
- **Telegram Bot Access** — (Optional) for remote telemetry

### 2. Initialization
```bash
# Clone and enter the backend directory
cd backend

# Install dependencies
pip install -r requirements.txt

# Configure environment
cp .env.example .env
```

### 3. Startup Engine
```bash
python main.py
```

On initial startup, the engine will:
1.  **Synthesize Baselines**: Generate 19,000+ data points for 8 zones.
2.  **Train Predictive Models**: Calibrate Isolation Forests for each zone.
3.  **Fetch Live Streams**: Parallel ingestion from global telemetry providers.
4.  **Activate Pipeline**: Enable the autonomous 9-module chain.

---

## 📁 Technical Directory Structure

```
.
├── main.py                 # Core FastAPI Orchestrator
├── scheduler.py            # Async Task Management
├── database.py             # Persistent State Layer (SQLAlchemy)
├── agents/                 # Autonomous Logic Modules
│   ├── data_agent.py       # Baseline Synthesis
│   ├── live_data_agent.py  # Telemetry Ingestion
│   ├── analysis_agent.py   # STL + Predictive Analytics
│   ├── decision_agent.py   # Risk Priority Scoring (4D)
│   ├── intelligence_agent.py # Attributed Root Cause & Simulations
│   └── impact_agent.py     # Economic Damage Estimation
└── frontend/               # The Dashboard Portal (Compiled Assets)
```

---

## 🔌 Core API Endpoints

The complete OpenAPI specification is available at `/docs`.

| Endpoint | Method | Description |
|----------|--------|-------------|
| `/api/zones` | `GET` | Catalog of monitored coastal zones |
| `/api/alerts`| `GET` | Risk-prioritized alerts from the Decision Core |
| `/api/forecast` | `GET` | 7-day predictive environmental modeling |
| `/api/simulate` | `POST`| High-fidelity ecological stress simulation |
| `/api/briefing` | `GET` | Contextual narrative of system status |

---

## 🛠️ Technology Stack
- **Engine**: Python, FastAPI
- **Persistence**: SQLite (Local) / PostgreSQL (Cloud)
- **Analytics**: Scikit-Learn, Statsmodels, Pandas
- **Logic Narrative**: Natural Language Inference Engine (Google Gemini)
- **Design System**: High-Fidelity Vanilla HTML/CSS with Glassmorphism principles

---

<div align="center">
  <p><b>EcoSentinel — High-Fidelity Coastal Governance through Predictive Intelligence 🌊</b></p>
</div>
