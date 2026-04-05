window.MOCK_DATA = {
  "/api/system/health": {
    "status": "operational",
    "uptime_seconds": 53593.3,
    "total_zones": 8,
    "total_readings": 19608,
    "total_anomalies_detected": 9489,
    "total_alerts_generated": 784,
    "total_alerts_suppressed": 318,
    "model_accuracy": 0.5714285714285714,
    "agents": [
      {
        "name": "\ud83d\udfe2 Data Agent (Live Pipeline)",
        "status": "operational",
        "last_run": null,
        "details": "19608 readings | Ingests from NOAA/OpenAQ/Open-Meteo every 6h"
      },
      {
        "name": "\ud83d\udd35 Analysis Agent",
        "status": "operational",
        "last_run": null,
        "details": "8/8 zone models trained, 9489 anomalies | Auto-retrain every 24h"
      },
      {
        "name": "\ud83d\udfe1 Decision Agent",
        "status": "operational",
        "last_run": null,
        "details": "784 alerts generated, 318 suppressed"
      },
      {
        "name": "\ud83d\udfe3 Memory Agent",
        "status": "operational",
        "last_run": null,
        "details": "279 feedback entries processed"
      },
      {
        "name": "\ud83d\udd34 Explanation Agent",
        "status": "operational",
        "last_run": null,
        "details": "Gemini LLM connected"
      },
      {
        "name": "\ud83d\udd17 Cascade Agent",
        "status": "operational",
        "last_run": null,
        "details": "Cross-zone cascade prediction via ocean current adjacency matrix"
      },
      {
        "name": "\ud83d\udcb0 Impact Agent",
        "status": "operational",
        "last_run": null,
        "details": "Economic impact estimation + incident reports + multi-language briefings"
      },
      {
        "name": "\ud83d\udcf1 Telegram Agent",
        "status": "operational",
        "last_run": null,
        "details": "Mobile alerts enabled"
      },
      {
        "name": "\u23f0 Background Scheduler",
        "status": "operational",
        "last_run": null,
        "details": "Ingestion: every 6h | Retrain: every 24h | Runs: 2"
      }
    ]
  },
  "/api/zones": [
    {
      "id": "zone_mumbai",
      "name": "Mumbai Coast",
      "region": "Arabian Sea",
      "lat": 19.076,
      "lng": 72.8777,
      "description": "Major port city coast, heavy shipping traffic, industrial discharge",
      "current_sensitivity": 1.1976,
      "alert_count_24h": 11,
      "anomaly_score": 0.088
    },
    {
      "id": "zone_goa",
      "name": "Goa Coast",
      "region": "Arabian Sea",
      "lat": 15.2993,
      "lng": 73.8142,
      "description": "Tourist coast, coral reef proximity, fishing grounds",
      "current_sensitivity": 1.0,
      "alert_count_24h": 25,
      "anomaly_score": 0.057
    },
    {
      "id": "zone_kochi",
      "name": "Kochi Coast",
      "region": "Indian Ocean",
      "lat": 9.9312,
      "lng": 76.2673,
      "description": "Backwaters ecosystem, major fishing port, monsoon-exposed",
      "current_sensitivity": 1.0,
      "alert_count_24h": 5,
      "anomaly_score": 0.083
    },
    {
      "id": "zone_chennai",
      "name": "Chennai Coast",
      "region": "Bay of Bengal",
      "lat": 13.0827,
      "lng": 80.2707,
      "description": "Cyclone-prone coast, industrial corridor, river discharge zone",
      "current_sensitivity": 1.0,
      "alert_count_24h": 7,
      "anomaly_score": 0.032
    },
    {
      "id": "zone_vizag",
      "name": "Visakhapatnam Coast",
      "region": "Bay of Bengal",
      "lat": 17.6868,
      "lng": 83.2185,
      "description": "Naval base coast, upwelling zone, cyclone corridor",
      "current_sensitivity": 1.0,
      "alert_count_24h": 22,
      "anomaly_score": 0.026
    },
    {
      "id": "zone_sundarbans",
      "name": "Sundarbans Delta",
      "region": "Bay of Bengal",
      "lat": 21.9497,
      "lng": 88.8967,
      "description": "Largest mangrove forest, high sediment load, biodiversity hotspot",
      "current_sensitivity": 0.5003,
      "alert_count_24h": 0,
      "anomaly_score": 0.029
    },
    {
      "id": "zone_kutch",
      "name": "Gulf of Kutch",
      "region": "Arabian Sea",
      "lat": 22.8712,
      "lng": 69.6704,
      "description": "Marine national park, coral reefs, tidal flats ecosystem",
      "current_sensitivity": 1.0,
      "alert_count_24h": 20,
      "anomaly_score": 0.024
    },
    {
      "id": "zone_andaman",
      "name": "Andaman Islands",
      "region": "Andaman Sea",
      "lat": 11.7401,
      "lng": 92.6586,
      "description": "Pristine coral reefs, cyclone genesis zone, marine protected area",
      "current_sensitivity": 1.0,
      "alert_count_24h": 10,
      "anomaly_score": 0.046
    }
  ],
  "/api/alerts?limit=5": {
    "total": 5,
    "active_alerts": 5,
    "suppressed_alerts": 0,
    "alerts": [
      {
        "id": 377,
        "zone_id": "zone_mumbai",
        "zone_name": "Mumbai Coast",
        "timestamp": "2026-04-04T20:00:00",
        "severity": "critical",
        "priority_score": 1.0,
        "title": "Multi-Signal Anomaly at Mumbai Coast",
        "description": "CHLOROPHYLL: 1.33 (below expected 1.40, deviation: 4.3%); TURBIDITY: 20.80 (above expected 16.30, deviation: 27.6%); WIND SPEED: 9.63 (above expected 5.49, deviation: 75.4%); SST: 35.02 (above expected 31.48, deviation: 11.2%); PH: 8.12 (above expected 8.09, deviation: 0.4%) | TREND: Getting worse | CONVERGENCE: 5 signals agree",
        "signals_involved": [
          "chlorophyll",
          "turbidity",
          "wind_speed",
          "sst",
          "ph"
        ],
        "magnitude_score": 1.0,
        "recency_score": 0.939,
        "trajectory_score": 0.669,
        "convergence_score": 1.0,
        "is_suppressed": false,
        "feedback": null
      },
      {
        "id": 761,
        "zone_id": "zone_mumbai",
        "zone_name": "Mumbai Coast",
        "timestamp": "2026-04-05T06:33:28.828835+00:00",
        "severity": "critical",
        "priority_score": 1.0,
        "title": "Multi-Signal Anomaly at Mumbai Coast",
        "description": "PH: 8.09 (above expected 8.01, deviation: 1.0%); SST: 28.50 (below expected 31.52, deviation: 9.6%); TURBIDITY: 18.50 (above expected 16.51, deviation: 12.1%); CHLOROPHYLL: 1.38 (below expected 1.72, deviation: 19.6%) | TREND: Getting worse | CONVERGENCE: 4 signals agree",
        "signals_involved": [
          "ph",
          "sst",
          "turbidity",
          "chlorophyll"
        ],
        "magnitude_score": 1.0,
        "recency_score": 0.994,
        "trajectory_score": 1.0,
        "convergence_score": 0.9,
        "is_suppressed": false,
        "feedback": null
      },
      {
        "id": 769,
        "zone_id": "zone_mumbai",
        "zone_name": "Mumbai Coast",
        "timestamp": "2026-04-05T06:33:28.828835+00:00",
        "severity": "critical",
        "priority_score": 1.0,
        "title": "Multi-Signal Anomaly at Mumbai Coast",
        "description": "SST: 28.50 (below expected 31.52, deviation: 9.6%); CHLOROPHYLL: 1.38 (below expected 1.72, deviation: 19.6%); TURBIDITY: 18.50 (above expected 16.51, deviation: 12.1%); PH: 8.09 (above expected 8.01, deviation: 1.0%) | TREND: Getting worse | CONVERGENCE: 4 signals agree",
        "signals_involved": [
          "sst",
          "chlorophyll",
          "turbidity",
          "ph"
        ],
        "magnitude_score": 1.0,
        "recency_score": 0.994,
        "trajectory_score": 1.0,
        "convergence_score": 0.9,
        "is_suppressed": false,
        "feedback": null
      },
      {
        "id": 777,
        "zone_id": "zone_mumbai",
        "zone_name": "Mumbai Coast",
        "timestamp": "2026-04-05T06:33:28.828835+00:00",
        "severity": "critical",
        "priority_score": 1.0,
        "title": "Multi-Signal Anomaly at Mumbai Coast",
        "description": "SST: 28.50 (below expected 31.52, deviation: 9.6%); TURBIDITY: 18.50 (above expected 16.51, deviation: 12.1%); CHLOROPHYLL: 1.38 (below expected 1.72, deviation: 19.6%); PH: 8.09 (above expected 8.01, deviation: 1.0%) | TREND: Getting worse | CONVERGENCE: 4 signals agree",
        "signals_involved": [
          "sst",
          "turbidity",
          "chlorophyll",
          "ph"
        ],
        "magnitude_score": 1.0,
        "recency_score": 0.96,
        "trajectory_score": 1.0,
        "convergence_score": 0.9,
        "is_suppressed": false,
        "feedback": null
      },
      {
        "id": 737,
        "zone_id": "zone_mumbai",
        "zone_name": "Mumbai Coast",
        "timestamp": "2026-04-04T23:00:00+00:00",
        "severity": "critical",
        "priority_score": 0.985,
        "title": "Multi-Signal Anomaly at Mumbai Coast",
        "description": "TURBIDITY: 18.50 (above expected 16.51, deviation: 12.1%); PH: 8.09 (above expected 8.02, deviation: 1.0%); SST: 33.99 (above expected 31.52, deviation: 7.8%); CHLOROPHYLL: 1.38 (below expected 1.72, deviation: 19.6%) | CONVERGENCE: 4 signals agree",
        "signals_involved": [
          "turbidity",
          "ph",
          "sst",
          "chlorophyll"
        ],
        "magnitude_score": 1.0,
        "recency_score": 1.0,
        "trajectory_score": 0.207,
        "convergence_score": 0.9,
        "is_suppressed": false,
        "feedback": null
      }
    ]
  },
  "/api/alerts?limit=50&include_suppressed=true": {
    "total": 50,
    "active_alerts": 1,
    "suppressed_alerts": 49,
    "alerts": [
      {
        "id": 25,
        "zone_id": "zone_mumbai",
        "zone_name": "Mumbai Coast",
        "timestamp": "2026-04-04T20:00:00",
        "severity": "critical",
        "priority_score": 1.0,
        "title": "Multi-Signal Anomaly at Mumbai Coast",
        "description": "WIND SPEED: 3.75 (below expected 5.92, deviation: 36.6%); CHLOROPHYLL: 1.39 (above expected 1.27, deviation: 8.9%); SST: 34.50 (above expected 31.59, deviation: 9.2%); PH: 8.06 (below expected 8.10, deviation: 0.5%); TURBIDITY: 22.55 (above expected 16.19, deviation: 39.2%) | TREND: Getting worse | CONVERGENCE: 5 signals agree",
        "signals_involved": [
          "wind_speed",
          "chlorophyll",
          "sst",
          "ph",
          "turbidity"
        ],
        "magnitude_score": 1.0,
        "recency_score": 0.939,
        "trajectory_score": 0.69,
        "convergence_score": 1.0,
        "is_suppressed": true,
        "feedback": "validated"
      },
      {
        "id": 57,
        "zone_id": "zone_mumbai",
        "zone_name": "Mumbai Coast",
        "timestamp": "2026-04-04T20:00:00",
        "severity": "critical",
        "priority_score": 1.0,
        "title": "Multi-Signal Anomaly at Mumbai Coast",
        "description": "SST: 34.50 (above expected 31.59, deviation: 9.2%); CHLOROPHYLL: 1.39 (above expected 1.27, deviation: 8.9%); TURBIDITY: 22.55 (above expected 16.19, deviation: 39.2%); WIND SPEED: 3.75 (below expected 5.92, deviation: 36.6%); PH: 8.06 (below expected 8.10, deviation: 0.5%) | CONVERGENCE: 5 signals agree",
        "signals_involved": [
          "sst",
          "chlorophyll",
          "turbidity",
          "wind_speed",
          "ph"
        ],
        "magnitude_score": 1.0,
        "recency_score": 0.939,
        "trajectory_score": 0.276,
        "convergence_score": 1.0,
        "is_suppressed": true,
        "feedback": "validated"
      },
      {
        "id": 59,
        "zone_id": "zone_mumbai",
        "zone_name": "Mumbai Coast",
        "timestamp": "2026-04-04T20:00:00",
        "severity": "critical",
        "priority_score": 1.0,
        "title": "Multi-Signal Anomaly at Mumbai Coast",
        "description": "SST: 34.50 (above expected 31.59, deviation: 9.2%); WIND SPEED: 3.75 (below expected 5.92, deviation: 36.6%); PH: 8.06 (below expected 8.10, deviation: 0.5%); TURBIDITY: 22.55 (above expected 16.19, deviation: 39.2%); CHLOROPHYLL: 1.39 (above expected 1.27, deviation: 8.9%) | CONVERGENCE: 5 signals agree",
        "signals_involved": [
          "sst",
          "wind_speed",
          "ph",
          "turbidity",
          "chlorophyll"
        ],
        "magnitude_score": 1.0,
        "recency_score": 0.939,
        "trajectory_score": 0.276,
        "convergence_score": 1.0,
        "is_suppressed": true,
        "feedback": "validated"
      },
      {
        "id": 73,
        "zone_id": "zone_mumbai",
        "zone_name": "Mumbai Coast",
        "timestamp": "2026-04-04T20:00:00",
        "severity": "critical",
        "priority_score": 1.0,
        "title": "Multi-Signal Anomaly at Mumbai Coast",
        "description": "PH: 8.06 (below expected 8.10, deviation: 0.5%); CHLOROPHYLL: 1.39 (above expected 1.27, deviation: 8.9%); SST: 34.50 (above expected 31.59, deviation: 9.2%); TURBIDITY: 22.55 (above expected 16.19, deviation: 39.2%); WIND SPEED: 3.75 (below expected 5.92, deviation: 36.6%) | CONVERGENCE: 5 signals agree",
        "signals_involved": [
          "ph",
          "chlorophyll",
          "sst",
          "turbidity",
          "wind_speed"
        ],
        "magnitude_score": 1.0,
        "recency_score": 0.939,
        "trajectory_score": 0.276,
        "convergence_score": 1.0,
        "is_suppressed": true,
        "feedback": null
      },
      {
        "id": 81,
        "zone_id": "zone_mumbai",
        "zone_name": "Mumbai Coast",
        "timestamp": "2026-04-04T20:00:00",
        "severity": "critical",
        "priority_score": 1.0,
        "title": "Multi-Signal Anomaly at Mumbai Coast",
        "description": "PH: 8.06 (below expected 8.10, deviation: 0.5%); TURBIDITY: 22.55 (above expected 16.19, deviation: 39.2%); WIND SPEED: 3.75 (below expected 5.92, deviation: 36.6%); CHLOROPHYLL: 1.39 (above expected 1.27, deviation: 8.9%); SST: 34.50 (above expected 31.59, deviation: 9.2%) | CONVERGENCE: 5 signals agree",
        "signals_involved": [
          "ph",
          "turbidity",
          "wind_speed",
          "chlorophyll",
          "sst"
        ],
        "magnitude_score": 1.0,
        "recency_score": 0.939,
        "trajectory_score": 0.276,
        "convergence_score": 1.0,
        "is_suppressed": true,
        "feedback": "false_positive"
      },
      {
        "id": 87,
        "zone_id": "zone_mumbai",
        "zone_name": "Mumbai Coast",
        "timestamp": "2026-04-04T20:00:00",
        "severity": "critical",
        "priority_score": 1.0,
        "title": "Multi-Signal Anomaly at Mumbai Coast",
        "description": "CHLOROPHYLL: 1.39 (above expected 1.27, deviation: 8.9%); TURBIDITY: 22.55 (above expected 16.19, deviation: 39.2%); SST: 34.50 (above expected 31.59, deviation: 9.2%); PH: 8.06 (below expected 8.10, deviation: 0.5%); WIND SPEED: 3.75 (below expected 5.92, deviation: 36.6%) | CONVERGENCE: 5 signals agree",
        "signals_involved": [
          "chlorophyll",
          "turbidity",
          "sst",
          "ph",
          "wind_speed"
        ],
        "magnitude_score": 1.0,
        "recency_score": 0.939,
        "trajectory_score": 0.276,
        "convergence_score": 1.0,
        "is_suppressed": true,
        "feedback": null
      },
      {
        "id": 97,
        "zone_id": "zone_mumbai",
        "zone_name": "Mumbai Coast",
        "timestamp": "2026-04-04T20:00:00",
        "severity": "critical",
        "priority_score": 1.0,
        "title": "Multi-Signal Anomaly at Mumbai Coast",
        "description": "PH: 8.06 (below expected 8.10, deviation: 0.5%); SST: 34.50 (above expected 31.59, deviation: 9.2%); WIND SPEED: 3.75 (below expected 5.92, deviation: 36.6%); CHLOROPHYLL: 1.39 (above expected 1.27, deviation: 8.9%); TURBIDITY: 22.55 (above expected 16.19, deviation: 39.2%) | CONVERGENCE: 5 signals agree",
        "signals_involved": [
          "ph",
          "sst",
          "wind_speed",
          "chlorophyll",
          "turbidity"
        ],
        "magnitude_score": 1.0,
        "recency_score": 0.939,
        "trajectory_score": 0.276,
        "convergence_score": 1.0,
        "is_suppressed": true,
        "feedback": null
      },
      {
        "id": 98,
        "zone_id": "zone_mumbai",
        "zone_name": "Mumbai Coast",
        "timestamp": "2026-04-04T20:00:00",
        "severity": "critical",
        "priority_score": 1.0,
        "title": "Multi-Signal Anomaly at Mumbai Coast",
        "description": "PH: 8.06 (below expected 8.10, deviation: 0.5%); WIND SPEED: 3.75 (below expected 5.92, deviation: 36.6%); TURBIDITY: 22.55 (above expected 16.19, deviation: 39.2%); CHLOROPHYLL: 1.39 (above expected 1.27, deviation: 8.9%); SST: 34.50 (above expected 31.59, deviation: 9.2%) | CONVERGENCE: 5 signals agree",
        "signals_involved": [
          "ph",
          "wind_speed",
          "turbidity",
          "chlorophyll",
          "sst"
        ],
        "magnitude_score": 1.0,
        "recency_score": 0.939,
        "trajectory_score": 0.276,
        "convergence_score": 1.0,
        "is_suppressed": true,
        "feedback": null
      },
      {
        "id": 113,
        "zone_id": "zone_mumbai",
        "zone_name": "Mumbai Coast",
        "timestamp": "2026-04-04T20:00:00",
        "severity": "critical",
        "priority_score": 1.0,
        "title": "Multi-Signal Anomaly at Mumbai Coast",
        "description": "SST: 34.50 (above expected 31.59, deviation: 9.2%); WIND SPEED: 3.75 (below expected 5.92, deviation: 36.6%); PH: 8.06 (below expected 8.10, deviation: 0.5%); TURBIDITY: 22.55 (above expected 16.19, deviation: 39.2%); CHLOROPHYLL: 1.39 (above expected 1.27, deviation: 8.9%) | CONVERGENCE: 5 signals agree",
        "signals_involved": [
          "sst",
          "wind_speed",
          "ph",
          "turbidity",
          "chlorophyll"
        ],
        "magnitude_score": 1.0,
        "recency_score": 0.939,
        "trajectory_score": 0.276,
        "convergence_score": 1.0,
        "is_suppressed": true,
        "feedback": null
      },
      {
        "id": 115,
        "zone_id": "zone_mumbai",
        "zone_name": "Mumbai Coast",
        "timestamp": "2026-04-04T20:00:00",
        "severity": "critical",
        "priority_score": 1.0,
        "title": "Multi-Signal Anomaly at Mumbai Coast",
        "description": "WIND SPEED: 3.75 (below expected 5.92, deviation: 36.6%); PH: 8.06 (below expected 8.10, deviation: 0.5%); SST: 34.50 (above expected 31.59, deviation: 9.2%); CHLOROPHYLL: 1.39 (above expected 1.27, deviation: 8.9%); TURBIDITY: 22.55 (above expected 16.19, deviation: 39.2%) | CONVERGENCE: 5 signals agree",
        "signals_involved": [
          "wind_speed",
          "ph",
          "sst",
          "chlorophyll",
          "turbidity"
        ],
        "magnitude_score": 1.0,
        "recency_score": 0.939,
        "trajectory_score": 0.276,
        "convergence_score": 1.0,
        "is_suppressed": true,
        "feedback": null
      },
      {
        "id": 129,
        "zone_id": "zone_mumbai",
        "zone_name": "Mumbai Coast",
        "timestamp": "2026-04-04T20:00:00",
        "severity": "critical",
        "priority_score": 1.0,
        "title": "Multi-Signal Anomaly at Mumbai Coast",
        "description": "CHLOROPHYLL: 1.39 (above expected 1.27, deviation: 8.9%); TURBIDITY: 22.55 (above expected 16.19, deviation: 39.2%); WIND SPEED: 3.75 (below expected 5.92, deviation: 36.6%); SST: 34.50 (above expected 31.59, deviation: 9.2%); PH: 8.06 (below expected 8.10, deviation: 0.5%) | CONVERGENCE: 5 signals agree",
        "signals_involved": [
          "chlorophyll",
          "turbidity",
          "wind_speed",
          "sst",
          "ph"
        ],
        "magnitude_score": 1.0,
        "recency_score": 0.939,
        "trajectory_score": 0.276,
        "convergence_score": 1.0,
        "is_suppressed": true,
        "feedback": null
      },
      {
        "id": 132,
        "zone_id": "zone_mumbai",
        "zone_name": "Mumbai Coast",
        "timestamp": "2026-04-04T20:00:00",
        "severity": "critical",
        "priority_score": 1.0,
        "title": "Multi-Signal Anomaly at Mumbai Coast",
        "description": "CHLOROPHYLL: 1.39 (above expected 1.27, deviation: 8.9%); TURBIDITY: 22.55 (above expected 16.19, deviation: 39.2%); PH: 8.06 (below expected 8.10, deviation: 0.5%); SST: 34.50 (above expected 31.59, deviation: 9.2%); WIND SPEED: 3.75 (below expected 5.92, deviation: 36.6%) | CONVERGENCE: 5 signals agree",
        "signals_involved": [
          "chlorophyll",
          "turbidity",
          "ph",
          "sst",
          "wind_speed"
        ],
        "magnitude_score": 1.0,
        "recency_score": 0.939,
        "trajectory_score": 0.276,
        "convergence_score": 1.0,
        "is_suppressed": true,
        "feedback": null
      },
      {
        "id": 145,
        "zone_id": "zone_mumbai",
        "zone_name": "Mumbai Coast",
        "timestamp": "2026-04-04T20:00:00",
        "severity": "critical",
        "priority_score": 1.0,
        "title": "Multi-Signal Anomaly at Mumbai Coast",
        "description": "SST: 34.50 (above expected 31.59, deviation: 9.2%); TURBIDITY: 22.55 (above expected 16.19, deviation: 39.2%); PH: 8.06 (below expected 8.10, deviation: 0.5%); CHLOROPHYLL: 1.39 (above expected 1.27, deviation: 8.9%); WIND SPEED: 3.75 (below expected 5.92, deviation: 36.6%) | CONVERGENCE: 5 signals agree",
        "signals_involved": [
          "sst",
          "turbidity",
          "ph",
          "chlorophyll",
          "wind_speed"
        ],
        "magnitude_score": 1.0,
        "recency_score": 0.939,
        "trajectory_score": 0.276,
        "convergence_score": 1.0,
        "is_suppressed": true,
        "feedback": null
      },
      {
        "id": 153,
        "zone_id": "zone_mumbai",
        "zone_name": "Mumbai Coast",
        "timestamp": "2026-04-04T20:00:00",
        "severity": "critical",
        "priority_score": 1.0,
        "title": "Multi-Signal Anomaly at Mumbai Coast",
        "description": "WIND SPEED: 3.75 (below expected 5.92, deviation: 36.6%); SST: 34.50 (above expected 31.59, deviation: 9.2%); TURBIDITY: 22.55 (above expected 16.19, deviation: 39.2%); CHLOROPHYLL: 1.39 (above expected 1.27, deviation: 8.9%); PH: 8.06 (below expected 8.10, deviation: 0.5%) | CONVERGENCE: 5 signals agree",
        "signals_involved": [
          "wind_speed",
          "sst",
          "turbidity",
          "chlorophyll",
          "ph"
        ],
        "magnitude_score": 1.0,
        "recency_score": 0.939,
        "trajectory_score": 0.276,
        "convergence_score": 1.0,
        "is_suppressed": true,
        "feedback": null
      },
      {
        "id": 161,
        "zone_id": "zone_mumbai",
        "zone_name": "Mumbai Coast",
        "timestamp": "2026-04-04T20:00:00",
        "severity": "critical",
        "priority_score": 1.0,
        "title": "Multi-Signal Anomaly at Mumbai Coast",
        "description": "SST: 34.50 (above expected 31.59, deviation: 9.2%); PH: 8.06 (below expected 8.10, deviation: 0.5%); TURBIDITY: 22.55 (above expected 16.19, deviation: 39.2%); WIND SPEED: 3.75 (below expected 5.92, deviation: 36.6%); CHLOROPHYLL: 1.39 (above expected 1.27, deviation: 8.9%) | CONVERGENCE: 5 signals agree",
        "signals_involved": [
          "sst",
          "ph",
          "turbidity",
          "wind_speed",
          "chlorophyll"
        ],
        "magnitude_score": 1.0,
        "recency_score": 0.939,
        "trajectory_score": 0.276,
        "convergence_score": 1.0,
        "is_suppressed": true,
        "feedback": null
      },
      {
        "id": 169,
        "zone_id": "zone_mumbai",
        "zone_name": "Mumbai Coast",
        "timestamp": "2026-04-04T20:00:00",
        "severity": "critical",
        "priority_score": 1.0,
        "title": "Multi-Signal Anomaly at Mumbai Coast",
        "description": "WIND SPEED: 3.75 (below expected 5.92, deviation: 36.6%); SST: 34.50 (above expected 31.59, deviation: 9.2%); CHLOROPHYLL: 1.39 (above expected 1.27, deviation: 8.9%); TURBIDITY: 22.55 (above expected 16.19, deviation: 39.2%); PH: 8.06 (below expected 8.10, deviation: 0.5%) | TREND: Getting worse | CONVERGENCE: 5 signals agree",
        "signals_involved": [
          "wind_speed",
          "sst",
          "chlorophyll",
          "turbidity",
          "ph"
        ],
        "magnitude_score": 1.0,
        "recency_score": 0.939,
        "trajectory_score": 0.69,
        "convergence_score": 1.0,
        "is_suppressed": true,
        "feedback": null
      },
      {
        "id": 177,
        "zone_id": "zone_mumbai",
        "zone_name": "Mumbai Coast",
        "timestamp": "2026-04-04T20:00:00",
        "severity": "critical",
        "priority_score": 1.0,
        "title": "Multi-Signal Anomaly at Mumbai Coast",
        "description": "TURBIDITY: 22.55 (above expected 16.19, deviation: 39.2%); SST: 34.50 (above expected 31.59, deviation: 9.2%); CHLOROPHYLL: 1.39 (above expected 1.27, deviation: 8.9%); WIND SPEED: 3.75 (below expected 5.92, deviation: 36.6%); PH: 8.06 (below expected 8.10, deviation: 0.5%) | TREND: Getting worse | CONVERGENCE: 5 signals agree",
        "signals_involved": [
          "turbidity",
          "sst",
          "chlorophyll",
          "wind_speed",
          "ph"
        ],
        "magnitude_score": 1.0,
        "recency_score": 0.939,
        "trajectory_score": 0.69,
        "convergence_score": 1.0,
        "is_suppressed": true,
        "feedback": null
      },
      {
        "id": 185,
        "zone_id": "zone_mumbai",
        "zone_name": "Mumbai Coast",
        "timestamp": "2026-04-04T20:00:00",
        "severity": "critical",
        "priority_score": 1.0,
        "title": "Multi-Signal Anomaly at Mumbai Coast",
        "description": "TURBIDITY: 22.55 (above expected 16.19, deviation: 39.2%); SST: 34.50 (above expected 31.59, deviation: 9.2%); PH: 8.06 (below expected 8.10, deviation: 0.5%); CHLOROPHYLL: 1.39 (above expected 1.27, deviation: 8.9%); WIND SPEED: 3.75 (below expected 5.92, deviation: 36.6%) | TREND: Getting worse | CONVERGENCE: 5 signals agree",
        "signals_involved": [
          "turbidity",
          "sst",
          "ph",
          "chlorophyll",
          "wind_speed"
        ],
        "magnitude_score": 1.0,
        "recency_score": 0.939,
        "trajectory_score": 0.69,
        "convergence_score": 1.0,
        "is_suppressed": true,
        "feedback": null
      },
      {
        "id": 217,
        "zone_id": "zone_mumbai",
        "zone_name": "Mumbai Coast",
        "timestamp": "2026-04-04T20:00:00",
        "severity": "critical",
        "priority_score": 1.0,
        "title": "Multi-Signal Anomaly at Mumbai Coast",
        "description": "TURBIDITY: 20.80 (above expected 16.30, deviation: 27.6%); SST: 35.02 (above expected 31.48, deviation: 11.2%); PH: 8.12 (above expected 8.09, deviation: 0.4%); WIND SPEED: 9.63 (above expected 5.49, deviation: 75.4%); CHLOROPHYLL: 1.33 (below expected 1.40, deviation: 4.3%) | TREND: Getting worse | CONVERGENCE: 5 signals agree",
        "signals_involved": [
          "turbidity",
          "sst",
          "ph",
          "wind_speed",
          "chlorophyll"
        ],
        "magnitude_score": 1.0,
        "recency_score": 0.939,
        "trajectory_score": 0.69,
        "convergence_score": 1.0,
        "is_suppressed": true,
        "feedback": null
      },
      {
        "id": 225,
        "zone_id": "zone_mumbai",
        "zone_name": "Mumbai Coast",
        "timestamp": "2026-04-04T20:00:00",
        "severity": "critical",
        "priority_score": 1.0,
        "title": "Multi-Signal Anomaly at Mumbai Coast",
        "description": "PH: 8.12 (above expected 8.09, deviation: 0.4%); WIND SPEED: 9.63 (above expected 5.49, deviation: 75.4%); TURBIDITY: 20.80 (above expected 16.30, deviation: 27.6%); CHLOROPHYLL: 1.33 (below expected 1.40, deviation: 4.3%); SST: 35.02 (above expected 31.48, deviation: 11.2%) | TREND: Getting worse | CONVERGENCE: 5 signals agree",
        "signals_involved": [
          "ph",
          "wind_speed",
          "turbidity",
          "chlorophyll",
          "sst"
        ],
        "magnitude_score": 1.0,
        "recency_score": 0.939,
        "trajectory_score": 0.69,
        "convergence_score": 1.0,
        "is_suppressed": true,
        "feedback": null
      },
      {
        "id": 233,
        "zone_id": "zone_mumbai",
        "zone_name": "Mumbai Coast",
        "timestamp": "2026-04-04T20:00:00",
        "severity": "critical",
        "priority_score": 1.0,
        "title": "Multi-Signal Anomaly at Mumbai Coast",
        "description": "PH: 8.12 (above expected 8.09, deviation: 0.4%); WIND SPEED: 9.63 (above expected 5.49, deviation: 75.4%); TURBIDITY: 20.80 (above expected 16.30, deviation: 27.6%); CHLOROPHYLL: 1.33 (below expected 1.40, deviation: 4.3%); SST: 35.02 (above expected 31.48, deviation: 11.2%) | TREND: Getting worse | CONVERGENCE: 5 signals agree",
        "signals_involved": [
          "ph",
          "wind_speed",
          "turbidity",
          "chlorophyll",
          "sst"
        ],
        "magnitude_score": 1.0,
        "recency_score": 0.939,
        "trajectory_score": 0.69,
        "convergence_score": 1.0,
        "is_suppressed": true,
        "feedback": null
      },
      {
        "id": 241,
        "zone_id": "zone_mumbai",
        "zone_name": "Mumbai Coast",
        "timestamp": "2026-04-04T20:00:00",
        "severity": "critical",
        "priority_score": 1.0,
        "title": "Multi-Signal Anomaly at Mumbai Coast",
        "description": "WIND SPEED: 9.63 (above expected 5.49, deviation: 75.4%); PH: 8.12 (above expected 8.09, deviation: 0.4%); SST: 35.02 (above expected 31.48, deviation: 11.2%); TURBIDITY: 20.80 (above expected 16.30, deviation: 27.6%); CHLOROPHYLL: 1.33 (below expected 1.40, deviation: 4.3%) | TREND: Getting worse | CONVERGENCE: 5 signals agree",
        "signals_involved": [
          "wind_speed",
          "ph",
          "sst",
          "turbidity",
          "chlorophyll"
        ],
        "magnitude_score": 1.0,
        "recency_score": 0.939,
        "trajectory_score": 0.69,
        "convergence_score": 1.0,
        "is_suppressed": true,
        "feedback": null
      },
      {
        "id": 249,
        "zone_id": "zone_mumbai",
        "zone_name": "Mumbai Coast",
        "timestamp": "2026-04-04T20:00:00",
        "severity": "critical",
        "priority_score": 1.0,
        "title": "Multi-Signal Anomaly at Mumbai Coast",
        "description": "PH: 8.12 (above expected 8.09, deviation: 0.4%); CHLOROPHYLL: 1.33 (below expected 1.40, deviation: 4.3%); WIND SPEED: 9.63 (above expected 5.49, deviation: 75.4%); SST: 35.02 (above expected 31.48, deviation: 11.2%); TURBIDITY: 20.80 (above expected 16.30, deviation: 27.6%) | TREND: Getting worse | CONVERGENCE: 5 signals agree",
        "signals_involved": [
          "ph",
          "chlorophyll",
          "wind_speed",
          "sst",
          "turbidity"
        ],
        "magnitude_score": 1.0,
        "recency_score": 0.939,
        "trajectory_score": 0.69,
        "convergence_score": 1.0,
        "is_suppressed": true,
        "feedback": null
      },
      {
        "id": 257,
        "zone_id": "zone_mumbai",
        "zone_name": "Mumbai Coast",
        "timestamp": "2026-04-04T20:00:00",
        "severity": "critical",
        "priority_score": 1.0,
        "title": "Multi-Signal Anomaly at Mumbai Coast",
        "description": "TURBIDITY: 20.80 (above expected 16.30, deviation: 27.6%); PH: 8.12 (above expected 8.09, deviation: 0.4%); CHLOROPHYLL: 1.33 (below expected 1.40, deviation: 4.3%); SST: 35.02 (above expected 31.48, deviation: 11.2%); WIND SPEED: 9.63 (above expected 5.49, deviation: 75.4%) | TREND: Getting worse | CONVERGENCE: 5 signals agree",
        "signals_involved": [
          "turbidity",
          "ph",
          "chlorophyll",
          "sst",
          "wind_speed"
        ],
        "magnitude_score": 1.0,
        "recency_score": 0.939,
        "trajectory_score": 0.69,
        "convergence_score": 1.0,
        "is_suppressed": true,
        "feedback": null
      },
      {
        "id": 265,
        "zone_id": "zone_mumbai",
        "zone_name": "Mumbai Coast",
        "timestamp": "2026-04-04T20:00:00",
        "severity": "critical",
        "priority_score": 1.0,
        "title": "Multi-Signal Anomaly at Mumbai Coast",
        "description": "WIND SPEED: 9.63 (above expected 5.49, deviation: 75.4%); TURBIDITY: 20.80 (above expected 16.30, deviation: 27.6%); SST: 35.02 (above expected 31.48, deviation: 11.2%); PH: 8.12 (above expected 8.09, deviation: 0.4%); CHLOROPHYLL: 1.33 (below expected 1.40, deviation: 4.3%) | TREND: Getting worse | CONVERGENCE: 5 signals agree",
        "signals_involved": [
          "wind_speed",
          "turbidity",
          "sst",
          "ph",
          "chlorophyll"
        ],
        "magnitude_score": 1.0,
        "recency_score": 0.939,
        "trajectory_score": 0.69,
        "convergence_score": 1.0,
        "is_suppressed": true,
        "feedback": null
      },
      {
        "id": 273,
        "zone_id": "zone_mumbai",
        "zone_name": "Mumbai Coast",
        "timestamp": "2026-04-04T20:00:00",
        "severity": "critical",
        "priority_score": 1.0,
        "title": "Multi-Signal Anomaly at Mumbai Coast",
        "description": "TURBIDITY: 20.80 (above expected 16.30, deviation: 27.6%); WIND SPEED: 9.63 (above expected 5.49, deviation: 75.4%); PH: 8.12 (above expected 8.09, deviation: 0.4%); SST: 35.02 (above expected 31.48, deviation: 11.2%); CHLOROPHYLL: 1.33 (below expected 1.40, deviation: 4.3%) | TREND: Getting worse | CONVERGENCE: 5 signals agree",
        "signals_involved": [
          "turbidity",
          "wind_speed",
          "ph",
          "sst",
          "chlorophyll"
        ],
        "magnitude_score": 1.0,
        "recency_score": 0.939,
        "trajectory_score": 0.69,
        "convergence_score": 1.0,
        "is_suppressed": true,
        "feedback": null
      },
      {
        "id": 281,
        "zone_id": "zone_mumbai",
        "zone_name": "Mumbai Coast",
        "timestamp": "2026-04-04T20:00:00",
        "severity": "critical",
        "priority_score": 1.0,
        "title": "Multi-Signal Anomaly at Mumbai Coast",
        "description": "CHLOROPHYLL: 1.33 (below expected 1.40, deviation: 4.3%); SST: 35.02 (above expected 31.48, deviation: 11.2%); TURBIDITY: 20.80 (above expected 16.30, deviation: 27.6%); PH: 8.12 (above expected 8.09, deviation: 0.4%); WIND SPEED: 9.63 (above expected 5.49, deviation: 75.4%) | TREND: Getting worse | CONVERGENCE: 5 signals agree",
        "signals_involved": [
          "chlorophyll",
          "sst",
          "turbidity",
          "ph",
          "wind_speed"
        ],
        "magnitude_score": 1.0,
        "recency_score": 0.939,
        "trajectory_score": 0.69,
        "convergence_score": 1.0,
        "is_suppressed": true,
        "feedback": null
      },
      {
        "id": 282,
        "zone_id": "zone_mumbai",
        "zone_name": "Mumbai Coast",
        "timestamp": "2026-04-04T20:00:00",
        "severity": "critical",
        "priority_score": 1.0,
        "title": "Multi-Signal Anomaly at Mumbai Coast",
        "description": "SST: 35.02 (above expected 31.48, deviation: 11.2%); TURBIDITY: 20.80 (above expected 16.30, deviation: 27.6%); PH: 8.12 (above expected 8.09, deviation: 0.4%); WIND SPEED: 9.63 (above expected 5.49, deviation: 75.4%); CHLOROPHYLL: 1.33 (below expected 1.40, deviation: 4.3%) | TREND: Getting worse | CONVERGENCE: 5 signals agree",
        "signals_involved": [
          "sst",
          "turbidity",
          "ph",
          "wind_speed",
          "chlorophyll"
        ],
        "magnitude_score": 1.0,
        "recency_score": 0.939,
        "trajectory_score": 0.69,
        "convergence_score": 1.0,
        "is_suppressed": true,
        "feedback": null
      },
      {
        "id": 297,
        "zone_id": "zone_mumbai",
        "zone_name": "Mumbai Coast",
        "timestamp": "2026-04-04T20:00:00",
        "severity": "critical",
        "priority_score": 1.0,
        "title": "Multi-Signal Anomaly at Mumbai Coast",
        "description": "SST: 35.02 (above expected 31.48, deviation: 11.2%); TURBIDITY: 20.80 (above expected 16.30, deviation: 27.6%); PH: 8.12 (above expected 8.09, deviation: 0.4%); WIND SPEED: 9.63 (above expected 5.49, deviation: 75.4%); CHLOROPHYLL: 1.33 (below expected 1.40, deviation: 4.3%) | TREND: Getting worse | CONVERGENCE: 5 signals agree",
        "signals_involved": [
          "sst",
          "turbidity",
          "ph",
          "wind_speed",
          "chlorophyll"
        ],
        "magnitude_score": 1.0,
        "recency_score": 0.939,
        "trajectory_score": 0.69,
        "convergence_score": 1.0,
        "is_suppressed": true,
        "feedback": null
      },
      {
        "id": 298,
        "zone_id": "zone_mumbai",
        "zone_name": "Mumbai Coast",
        "timestamp": "2026-04-04T20:00:00",
        "severity": "critical",
        "priority_score": 1.0,
        "title": "Multi-Signal Anomaly at Mumbai Coast",
        "description": "SST: 35.02 (above expected 31.48, deviation: 11.2%); TURBIDITY: 20.80 (above expected 16.30, deviation: 27.6%); PH: 8.12 (above expected 8.09, deviation: 0.4%); CHLOROPHYLL: 1.33 (below expected 1.40, deviation: 4.3%); WIND SPEED: 9.63 (above expected 5.49, deviation: 75.4%) | TREND: Getting worse | CONVERGENCE: 5 signals agree",
        "signals_involved": [
          "sst",
          "turbidity",
          "ph",
          "chlorophyll",
          "wind_speed"
        ],
        "magnitude_score": 1.0,
        "recency_score": 0.939,
        "trajectory_score": 0.69,
        "convergence_score": 1.0,
        "is_suppressed": true,
        "feedback": null
      },
      {
        "id": 313,
        "zone_id": "zone_mumbai",
        "zone_name": "Mumbai Coast",
        "timestamp": "2026-04-04T20:00:00",
        "severity": "critical",
        "priority_score": 1.0,
        "title": "Multi-Signal Anomaly at Mumbai Coast",
        "description": "WIND SPEED: 9.63 (above expected 5.49, deviation: 75.4%); TURBIDITY: 20.80 (above expected 16.30, deviation: 27.6%); CHLOROPHYLL: 1.33 (below expected 1.40, deviation: 4.3%); PH: 8.12 (above expected 8.09, deviation: 0.4%); SST: 35.02 (above expected 31.48, deviation: 11.2%) | TREND: Getting worse | CONVERGENCE: 5 signals agree",
        "signals_involved": [
          "wind_speed",
          "turbidity",
          "chlorophyll",
          "ph",
          "sst"
        ],
        "magnitude_score": 1.0,
        "recency_score": 0.939,
        "trajectory_score": 0.69,
        "convergence_score": 1.0,
        "is_suppressed": true,
        "feedback": null
      },
      {
        "id": 314,
        "zone_id": "zone_mumbai",
        "zone_name": "Mumbai Coast",
        "timestamp": "2026-04-04T20:00:00",
        "severity": "critical",
        "priority_score": 1.0,
        "title": "Multi-Signal Anomaly at Mumbai Coast",
        "description": "PH: 8.12 (above expected 8.09, deviation: 0.4%); CHLOROPHYLL: 1.33 (below expected 1.40, deviation: 4.3%); SST: 35.02 (above expected 31.48, deviation: 11.2%); TURBIDITY: 20.80 (above expected 16.30, deviation: 27.6%); WIND SPEED: 9.63 (above expected 5.49, deviation: 75.4%) | TREND: Getting worse | CONVERGENCE: 5 signals agree",
        "signals_involved": [
          "ph",
          "chlorophyll",
          "sst",
          "turbidity",
          "wind_speed"
        ],
        "magnitude_score": 1.0,
        "recency_score": 0.939,
        "trajectory_score": 0.69,
        "convergence_score": 1.0,
        "is_suppressed": true,
        "feedback": null
      },
      {
        "id": 329,
        "zone_id": "zone_mumbai",
        "zone_name": "Mumbai Coast",
        "timestamp": "2026-04-04T20:00:00",
        "severity": "critical",
        "priority_score": 1.0,
        "title": "Multi-Signal Anomaly at Mumbai Coast",
        "description": "SST: 35.02 (above expected 31.48, deviation: 11.2%); PH: 8.12 (above expected 8.09, deviation: 0.4%); TURBIDITY: 20.80 (above expected 16.30, deviation: 27.6%); CHLOROPHYLL: 1.33 (below expected 1.40, deviation: 4.3%); WIND SPEED: 9.63 (above expected 5.49, deviation: 75.4%) | TREND: Getting worse | CONVERGENCE: 5 signals agree",
        "signals_involved": [
          "sst",
          "ph",
          "turbidity",
          "chlorophyll",
          "wind_speed"
        ],
        "magnitude_score": 1.0,
        "recency_score": 0.939,
        "trajectory_score": 0.69,
        "convergence_score": 1.0,
        "is_suppressed": true,
        "feedback": null
      },
      {
        "id": 330,
        "zone_id": "zone_mumbai",
        "zone_name": "Mumbai Coast",
        "timestamp": "2026-04-04T20:00:00",
        "severity": "critical",
        "priority_score": 1.0,
        "title": "Multi-Signal Anomaly at Mumbai Coast",
        "description": "TURBIDITY: 20.80 (above expected 16.30, deviation: 27.6%); CHLOROPHYLL: 1.33 (below expected 1.40, deviation: 4.3%); PH: 8.12 (above expected 8.09, deviation: 0.4%); WIND SPEED: 9.63 (above expected 5.49, deviation: 75.4%); SST: 35.02 (above expected 31.48, deviation: 11.2%) | TREND: Getting worse | CONVERGENCE: 5 signals agree",
        "signals_involved": [
          "turbidity",
          "chlorophyll",
          "ph",
          "wind_speed",
          "sst"
        ],
        "magnitude_score": 1.0,
        "recency_score": 0.939,
        "trajectory_score": 0.69,
        "convergence_score": 1.0,
        "is_suppressed": true,
        "feedback": null
      },
      {
        "id": 345,
        "zone_id": "zone_mumbai",
        "zone_name": "Mumbai Coast",
        "timestamp": "2026-04-04T20:00:00",
        "severity": "critical",
        "priority_score": 1.0,
        "title": "Multi-Signal Anomaly at Mumbai Coast",
        "description": "SST: 35.02 (above expected 31.48, deviation: 11.2%); WIND SPEED: 9.63 (above expected 5.49, deviation: 75.4%); CHLOROPHYLL: 1.33 (below expected 1.40, deviation: 4.3%); PH: 8.12 (above expected 8.09, deviation: 0.4%); TURBIDITY: 20.80 (above expected 16.30, deviation: 27.6%) | TREND: Getting worse | CONVERGENCE: 5 signals agree",
        "signals_involved": [
          "sst",
          "wind_speed",
          "chlorophyll",
          "ph",
          "turbidity"
        ],
        "magnitude_score": 1.0,
        "recency_score": 0.939,
        "trajectory_score": 0.69,
        "convergence_score": 1.0,
        "is_suppressed": true,
        "feedback": null
      },
      {
        "id": 353,
        "zone_id": "zone_mumbai",
        "zone_name": "Mumbai Coast",
        "timestamp": "2026-04-04T20:00:00",
        "severity": "critical",
        "priority_score": 1.0,
        "title": "Multi-Signal Anomaly at Mumbai Coast",
        "description": "CHLOROPHYLL: 1.33 (below expected 1.40, deviation: 4.3%); PH: 8.12 (above expected 8.09, deviation: 0.4%); TURBIDITY: 20.80 (above expected 16.30, deviation: 27.6%); SST: 35.02 (above expected 31.48, deviation: 11.2%); WIND SPEED: 9.63 (above expected 5.49, deviation: 75.4%) | TREND: Getting worse | CONVERGENCE: 5 signals agree",
        "signals_involved": [
          "chlorophyll",
          "ph",
          "turbidity",
          "sst",
          "wind_speed"
        ],
        "magnitude_score": 1.0,
        "recency_score": 0.939,
        "trajectory_score": 0.69,
        "convergence_score": 1.0,
        "is_suppressed": true,
        "feedback": null
      },
      {
        "id": 361,
        "zone_id": "zone_mumbai",
        "zone_name": "Mumbai Coast",
        "timestamp": "2026-04-04T20:00:00",
        "severity": "critical",
        "priority_score": 1.0,
        "title": "Multi-Signal Anomaly at Mumbai Coast",
        "description": "PH: 8.12 (above expected 8.09, deviation: 0.4%); SST: 35.02 (above expected 31.48, deviation: 11.2%); TURBIDITY: 20.80 (above expected 16.30, deviation: 27.6%); CHLOROPHYLL: 1.33 (below expected 1.40, deviation: 4.3%); WIND SPEED: 9.63 (above expected 5.49, deviation: 75.4%) | TREND: Getting worse | CONVERGENCE: 5 signals agree",
        "signals_involved": [
          "ph",
          "sst",
          "turbidity",
          "chlorophyll",
          "wind_speed"
        ],
        "magnitude_score": 1.0,
        "recency_score": 0.939,
        "trajectory_score": 0.69,
        "convergence_score": 1.0,
        "is_suppressed": true,
        "feedback": null
      },
      {
        "id": 369,
        "zone_id": "zone_mumbai",
        "zone_name": "Mumbai Coast",
        "timestamp": "2026-04-04T20:00:00",
        "severity": "critical",
        "priority_score": 1.0,
        "title": "Multi-Signal Anomaly at Mumbai Coast",
        "description": "WIND SPEED: 9.63 (above expected 5.49, deviation: 75.4%); CHLOROPHYLL: 1.33 (below expected 1.40, deviation: 4.3%); PH: 8.12 (above expected 8.09, deviation: 0.4%); SST: 35.02 (above expected 31.48, deviation: 11.2%); TURBIDITY: 20.80 (above expected 16.30, deviation: 27.6%) | TREND: Getting worse | CONVERGENCE: 5 signals agree",
        "signals_involved": [
          "wind_speed",
          "chlorophyll",
          "ph",
          "sst",
          "turbidity"
        ],
        "magnitude_score": 1.0,
        "recency_score": 0.939,
        "trajectory_score": 0.69,
        "convergence_score": 1.0,
        "is_suppressed": true,
        "feedback": null
      },
      {
        "id": 377,
        "zone_id": "zone_mumbai",
        "zone_name": "Mumbai Coast",
        "timestamp": "2026-04-04T20:00:00",
        "severity": "critical",
        "priority_score": 1.0,
        "title": "Multi-Signal Anomaly at Mumbai Coast",
        "description": "CHLOROPHYLL: 1.33 (below expected 1.40, deviation: 4.3%); TURBIDITY: 20.80 (above expected 16.30, deviation: 27.6%); WIND SPEED: 9.63 (above expected 5.49, deviation: 75.4%); SST: 35.02 (above expected 31.48, deviation: 11.2%); PH: 8.12 (above expected 8.09, deviation: 0.4%) | TREND: Getting worse | CONVERGENCE: 5 signals agree",
        "signals_involved": [
          "chlorophyll",
          "turbidity",
          "wind_speed",
          "sst",
          "ph"
        ],
        "magnitude_score": 1.0,
        "recency_score": 0.939,
        "trajectory_score": 0.669,
        "convergence_score": 1.0,
        "is_suppressed": false,
        "feedback": null
      },
      {
        "id": 385,
        "zone_id": "zone_mumbai",
        "zone_name": "Mumbai Coast",
        "timestamp": "2026-04-04T20:00:00",
        "severity": "critical",
        "priority_score": 1.0,
        "title": "Multi-Signal Anomaly at Mumbai Coast",
        "description": "CHLOROPHYLL: 1.33 (below expected 1.40, deviation: 4.3%); PH: 8.12 (above expected 8.09, deviation: 0.4%); SST: 35.02 (above expected 31.48, deviation: 11.2%); WIND SPEED: 9.63 (above expected 5.49, deviation: 75.4%); TURBIDITY: 20.80 (above expected 16.30, deviation: 27.6%) | TREND: Getting worse | CONVERGENCE: 5 signals agree",
        "signals_involved": [
          "chlorophyll",
          "ph",
          "sst",
          "wind_speed",
          "turbidity"
        ],
        "magnitude_score": 1.0,
        "recency_score": 0.939,
        "trajectory_score": 0.669,
        "convergence_score": 1.0,
        "is_suppressed": true,
        "feedback": null
      },
      {
        "id": 393,
        "zone_id": "zone_mumbai",
        "zone_name": "Mumbai Coast",
        "timestamp": "2026-04-04T20:00:00",
        "severity": "critical",
        "priority_score": 1.0,
        "title": "Multi-Signal Anomaly at Mumbai Coast",
        "description": "CHLOROPHYLL: 4.10 (above expected 1.48, deviation: 176.3%); TURBIDITY: 13.92 (below expected 16.34, deviation: 14.8%); WIND SPEED: 9.63 (above expected 5.49, deviation: 75.4%); PH: 8.12 (above expected 8.09, deviation: 0.4%); SST: 28.50 (below expected 31.41, deviation: 9.3%) | TREND: Getting worse | CONVERGENCE: 5 signals agree",
        "signals_involved": [
          "chlorophyll",
          "turbidity",
          "wind_speed",
          "ph",
          "sst"
        ],
        "magnitude_score": 1.0,
        "recency_score": 0.939,
        "trajectory_score": 1.0,
        "convergence_score": 1.0,
        "is_suppressed": true,
        "feedback": null
      },
      {
        "id": 409,
        "zone_id": "zone_mumbai",
        "zone_name": "Mumbai Coast",
        "timestamp": "2026-04-04T20:00:00",
        "severity": "critical",
        "priority_score": 1.0,
        "title": "Multi-Signal Anomaly at Mumbai Coast",
        "description": "CHLOROPHYLL: 1.39 (above expected 1.27, deviation: 8.9%); WIND SPEED: 5.81 (above expected 5.09, deviation: 14.2%); TURBIDITY: 13.92 (below expected 16.34, deviation: 14.8%); PH: 8.11 (above expected 8.07, deviation: 0.4%); SST: 35.02 (above expected 31.48, deviation: 11.2%) | TREND: Getting worse | CONVERGENCE: 5 signals agree",
        "signals_involved": [
          "chlorophyll",
          "wind_speed",
          "turbidity",
          "ph",
          "sst"
        ],
        "magnitude_score": 1.0,
        "recency_score": 0.939,
        "trajectory_score": 1.0,
        "convergence_score": 1.0,
        "is_suppressed": true,
        "feedback": null
      },
      {
        "id": 417,
        "zone_id": "zone_mumbai",
        "zone_name": "Mumbai Coast",
        "timestamp": "2026-04-04T20:00:00",
        "severity": "critical",
        "priority_score": 1.0,
        "title": "Multi-Signal Anomaly at Mumbai Coast",
        "description": "TURBIDITY: 13.92 (below expected 16.45, deviation: 15.4%); PH: 8.13 (above expected 8.07, deviation: 0.8%); WIND SPEED: 5.81 (above expected 5.09, deviation: 14.2%); SST: 34.59 (above expected 31.40, deviation: 10.2%); CHLOROPHYLL: 1.44 (below expected 1.54, deviation: 6.8%) | TREND: Getting worse | CONVERGENCE: 5 signals agree",
        "signals_involved": [
          "turbidity",
          "ph",
          "wind_speed",
          "sst",
          "chlorophyll"
        ],
        "magnitude_score": 1.0,
        "recency_score": 0.939,
        "trajectory_score": 1.0,
        "convergence_score": 1.0,
        "is_suppressed": true,
        "feedback": null
      },
      {
        "id": 425,
        "zone_id": "zone_mumbai",
        "zone_name": "Mumbai Coast",
        "timestamp": "2026-04-04T22:00:00+00:00",
        "severity": "critical",
        "priority_score": 1.0,
        "title": "Multi-Signal Anomaly at Mumbai Coast",
        "description": "CHLOROPHYLL: 1.01 (below expected 1.56, deviation: 35.5%); PH: 8.13 (above expected 8.07, deviation: 0.8%); WIND SPEED: 5.81 (above expected 5.09, deviation: 14.2%); SST: 33.87 (above expected 31.40, deviation: 7.9%); TURBIDITY: 13.92 (below expected 16.45, deviation: 15.4%) | TREND: Getting worse | CONVERGENCE: 5 signals agree",
        "signals_involved": [
          "chlorophyll",
          "ph",
          "wind_speed",
          "sst",
          "turbidity"
        ],
        "magnitude_score": 1.0,
        "recency_score": 0.979,
        "trajectory_score": 1.0,
        "convergence_score": 1.0,
        "is_suppressed": true,
        "feedback": null
      },
      {
        "id": 433,
        "zone_id": "zone_mumbai",
        "zone_name": "Mumbai Coast",
        "timestamp": "2026-04-04T23:00:00+00:00",
        "severity": "critical",
        "priority_score": 1.0,
        "title": "Multi-Signal Anomaly at Mumbai Coast",
        "description": "SST: 33.87 (above expected 31.40, deviation: 7.9%); TURBIDITY: 13.92 (below expected 16.45, deviation: 15.4%); PH: 8.13 (above expected 8.07, deviation: 0.8%); CHLOROPHYLL: 1.01 (below expected 1.56, deviation: 35.5%); WIND SPEED: 5.16 (above expected 4.95, deviation: 4.3%) | TREND: Getting worse | CONVERGENCE: 5 signals agree",
        "signals_involved": [
          "sst",
          "turbidity",
          "ph",
          "chlorophyll",
          "wind_speed"
        ],
        "magnitude_score": 1.0,
        "recency_score": 1.0,
        "trajectory_score": 1.0,
        "convergence_score": 1.0,
        "is_suppressed": true,
        "feedback": null
      },
      {
        "id": 441,
        "zone_id": "zone_mumbai",
        "zone_name": "Mumbai Coast",
        "timestamp": "2026-04-04T23:00:00+00:00",
        "severity": "critical",
        "priority_score": 1.0,
        "title": "Multi-Signal Anomaly at Mumbai Coast",
        "description": "SST: 33.87 (above expected 31.40, deviation: 7.9%); PH: 8.13 (above expected 8.07, deviation: 0.8%); CHLOROPHYLL: 1.01 (below expected 1.56, deviation: 35.5%); WIND SPEED: 5.16 (above expected 4.95, deviation: 4.3%); TURBIDITY: 13.92 (below expected 16.45, deviation: 15.4%) | TREND: Getting worse | CONVERGENCE: 5 signals agree",
        "signals_involved": [
          "sst",
          "ph",
          "chlorophyll",
          "wind_speed",
          "turbidity"
        ],
        "magnitude_score": 1.0,
        "recency_score": 1.0,
        "trajectory_score": 1.0,
        "convergence_score": 1.0,
        "is_suppressed": true,
        "feedback": null
      },
      {
        "id": 449,
        "zone_id": "zone_mumbai",
        "zone_name": "Mumbai Coast",
        "timestamp": "2026-04-04T23:00:00+00:00",
        "severity": "critical",
        "priority_score": 1.0,
        "title": "Multi-Signal Anomaly at Mumbai Coast",
        "description": "SST: 33.87 (above expected 31.40, deviation: 7.9%); WIND SPEED: 5.16 (above expected 4.95, deviation: 4.3%); CHLOROPHYLL: 1.06 (below expected 1.58, deviation: 33.0%); PH: 8.09 (above expected 8.08, deviation: 0.2%); TURBIDITY: 13.92 (below expected 16.45, deviation: 15.4%) | TREND: Getting worse | CONVERGENCE: 5 signals agree",
        "signals_involved": [
          "sst",
          "wind_speed",
          "chlorophyll",
          "ph",
          "turbidity"
        ],
        "magnitude_score": 1.0,
        "recency_score": 1.0,
        "trajectory_score": 1.0,
        "convergence_score": 1.0,
        "is_suppressed": true,
        "feedback": null
      },
      {
        "id": 457,
        "zone_id": "zone_mumbai",
        "zone_name": "Mumbai Coast",
        "timestamp": "2026-04-04T23:00:00+00:00",
        "severity": "critical",
        "priority_score": 1.0,
        "title": "Multi-Signal Anomaly at Mumbai Coast",
        "description": "CHLOROPHYLL: 1.06 (below expected 1.58, deviation: 33.0%); PH: 8.09 (above expected 8.05, deviation: 0.5%); WIND SPEED: 5.16 (above expected 4.95, deviation: 4.3%); SST: 33.74 (above expected 31.40, deviation: 7.5%); TURBIDITY: 18.50 (above expected 16.51, deviation: 12.1%) | TREND: Getting worse | CONVERGENCE: 5 signals agree",
        "signals_involved": [
          "chlorophyll",
          "ph",
          "wind_speed",
          "sst",
          "turbidity"
        ],
        "magnitude_score": 1.0,
        "recency_score": 1.0,
        "trajectory_score": 1.0,
        "convergence_score": 1.0,
        "is_suppressed": true,
        "feedback": null
      },
      {
        "id": 465,
        "zone_id": "zone_mumbai",
        "zone_name": "Mumbai Coast",
        "timestamp": "2026-04-04T23:00:00+00:00",
        "severity": "critical",
        "priority_score": 1.0,
        "title": "Multi-Signal Anomaly at Mumbai Coast",
        "description": "PH: 8.09 (above expected 8.05, deviation: 0.5%); SST: 33.74 (above expected 31.40, deviation: 7.5%); CHLOROPHYLL: 1.06 (below expected 1.58, deviation: 33.0%); TURBIDITY: 18.50 (above expected 16.51, deviation: 12.1%); WIND SPEED: 5.16 (above expected 4.95, deviation: 4.3%) | TREND: Getting worse | CONVERGENCE: 5 signals agree",
        "signals_involved": [
          "ph",
          "sst",
          "chlorophyll",
          "turbidity",
          "wind_speed"
        ],
        "magnitude_score": 1.0,
        "recency_score": 1.0,
        "trajectory_score": 1.0,
        "convergence_score": 1.0,
        "is_suppressed": true,
        "feedback": null
      },
      {
        "id": 473,
        "zone_id": "zone_mumbai",
        "zone_name": "Mumbai Coast",
        "timestamp": "2026-04-04T23:00:00+00:00",
        "severity": "critical",
        "priority_score": 1.0,
        "title": "Multi-Signal Anomaly at Mumbai Coast",
        "description": "TURBIDITY: 18.50 (above expected 16.51, deviation: 12.1%); SST: 33.74 (above expected 31.40, deviation: 7.5%); PH: 8.07 (above expected 8.05, deviation: 0.2%); CHLOROPHYLL: 1.06 (below expected 1.69, deviation: 37.4%); WIND SPEED: 5.16 (above expected 4.95, deviation: 4.3%) | TREND: Getting worse | CONVERGENCE: 5 signals agree",
        "signals_involved": [
          "turbidity",
          "sst",
          "ph",
          "chlorophyll",
          "wind_speed"
        ],
        "magnitude_score": 1.0,
        "recency_score": 1.0,
        "trajectory_score": 1.0,
        "convergence_score": 1.0,
        "is_suppressed": true,
        "feedback": null
      }
    ]
  },
  "/api/briefing": {
    "timestamp": "2026-04-05T08:37:08.943210",
    "summary": "\u26a0\ufe0f Environmental Sentinel Briefing \u2014 10 active alert(s)\n\n1. \ud83d\udd34 **Multi-Signal Anomaly at Mumbai Coast** (Priority: 1.00)\n   CHLOROPHYLL: 1.33 (below expected 1.40, deviation: 4.3%); TURBIDITY: 20.80 (above expected 16.30, deviation: 27.6%); WIND SPEED: 9.63 (above expected 5.49, deviation: 75.4%); SST: 35.02 (above expected 31.48, deviation: 11.2%); PH: 8.12 (above expected 8.09, deviation: 0.4%) | TREND: Getting worse | CONVERGENCE: 5 signals agree\n\n2. \ud83d\udd34 **Multi-Signal Anomaly at Mumbai Coast** (Priority: 1.00)\n   PH: 8.09 (above expected 8.01, deviation: 1.0%); SST: 28.50 (below expected 31.52, deviation: 9.6%); TURBIDITY: 18.50 (above expected 16.51, deviation: 12.1%); CHLOROPHYLL: 1.38 (below expected 1.72, deviation: 19.6%) | TREND: Getting worse | CONVERGENCE: 4 signals agree\n\n3. \ud83d\udd34 **Multi-Signal Anomaly at Mumbai Coast** (Priority: 1.00)\n   SST: 28.50 (below expected 31.52, deviation: 9.6%); CHLOROPHYLL: 1.38 (below expected 1.72, deviation: 19.6%); TURBIDITY: 18.50 (above expected 16.51, deviation: 12.1%); PH: 8.09 (above expected 8.01, deviation: 1.0%) | TREND: Getting worse | CONVERGENCE: 4 signals agree\n\n4. \ud83d\udd34 **Multi-Signal Anomaly at Mumbai Coast** (Priority: 1.00)\n   SST: 28.50 (below expected 31.52, deviation: 9.6%); TURBIDITY: 18.50 (above expected 16.51, deviation: 12.1%); CHLOROPHYLL: 1.38 (below expected 1.72, deviation: 19.6%); PH: 8.09 (above expected 8.01, deviation: 1.0%) | TREND: Getting worse | CONVERGENCE: 4 signals agree\n\n5. \ud83d\udd34 **Multi-Signal Anomaly at Mumbai Coast** (Priority: 0.98)\n   TURBIDITY: 18.50 (above expected 16.51, deviation: 12.1%); PH: 8.09 (above expected 8.02, deviation: 1.0%); SST: 33.99 (above expected 31.52, deviation: 7.8%); CHLOROPHYLL: 1.38 (below expected 1.72, deviation: 19.6%) | CONVERGENCE: 4 signals agree\n",
    "top_alerts": [
      {
        "id": 377,
        "zone_id": "zone_mumbai",
        "zone_name": "Mumbai Coast",
        "timestamp": "2026-04-04T20:00:00",
        "severity": "critical",
        "priority_score": 1.0,
        "title": "Multi-Signal Anomaly at Mumbai Coast",
        "description": "CHLOROPHYLL: 1.33 (below expected 1.40, deviation: 4.3%); TURBIDITY: 20.80 (above expected 16.30, deviation: 27.6%); WIND SPEED: 9.63 (above expected 5.49, deviation: 75.4%); SST: 35.02 (above expected 31.48, deviation: 11.2%); PH: 8.12 (above expected 8.09, deviation: 0.4%) | TREND: Getting worse | CONVERGENCE: 5 signals agree",
        "signals_involved": [
          "chlorophyll",
          "turbidity",
          "wind_speed",
          "sst",
          "ph"
        ],
        "magnitude_score": 1.0,
        "recency_score": 0.939,
        "trajectory_score": 0.669,
        "convergence_score": 1.0,
        "is_suppressed": false,
        "feedback": null
      },
      {
        "id": 761,
        "zone_id": "zone_mumbai",
        "zone_name": "Mumbai Coast",
        "timestamp": "2026-04-05T06:33:28.828835+00:00",
        "severity": "critical",
        "priority_score": 1.0,
        "title": "Multi-Signal Anomaly at Mumbai Coast",
        "description": "PH: 8.09 (above expected 8.01, deviation: 1.0%); SST: 28.50 (below expected 31.52, deviation: 9.6%); TURBIDITY: 18.50 (above expected 16.51, deviation: 12.1%); CHLOROPHYLL: 1.38 (below expected 1.72, deviation: 19.6%) | TREND: Getting worse | CONVERGENCE: 4 signals agree",
        "signals_involved": [
          "ph",
          "sst",
          "turbidity",
          "chlorophyll"
        ],
        "magnitude_score": 1.0,
        "recency_score": 0.994,
        "trajectory_score": 1.0,
        "convergence_score": 0.9,
        "is_suppressed": false,
        "feedback": null
      },
      {
        "id": 769,
        "zone_id": "zone_mumbai",
        "zone_name": "Mumbai Coast",
        "timestamp": "2026-04-05T06:33:28.828835+00:00",
        "severity": "critical",
        "priority_score": 1.0,
        "title": "Multi-Signal Anomaly at Mumbai Coast",
        "description": "SST: 28.50 (below expected 31.52, deviation: 9.6%); CHLOROPHYLL: 1.38 (below expected 1.72, deviation: 19.6%); TURBIDITY: 18.50 (above expected 16.51, deviation: 12.1%); PH: 8.09 (above expected 8.01, deviation: 1.0%) | TREND: Getting worse | CONVERGENCE: 4 signals agree",
        "signals_involved": [
          "sst",
          "chlorophyll",
          "turbidity",
          "ph"
        ],
        "magnitude_score": 1.0,
        "recency_score": 0.994,
        "trajectory_score": 1.0,
        "convergence_score": 0.9,
        "is_suppressed": false,
        "feedback": null
      },
      {
        "id": 777,
        "zone_id": "zone_mumbai",
        "zone_name": "Mumbai Coast",
        "timestamp": "2026-04-05T06:33:28.828835+00:00",
        "severity": "critical",
        "priority_score": 1.0,
        "title": "Multi-Signal Anomaly at Mumbai Coast",
        "description": "SST: 28.50 (below expected 31.52, deviation: 9.6%); TURBIDITY: 18.50 (above expected 16.51, deviation: 12.1%); CHLOROPHYLL: 1.38 (below expected 1.72, deviation: 19.6%); PH: 8.09 (above expected 8.01, deviation: 1.0%) | TREND: Getting worse | CONVERGENCE: 4 signals agree",
        "signals_involved": [
          "sst",
          "turbidity",
          "chlorophyll",
          "ph"
        ],
        "magnitude_score": 1.0,
        "recency_score": 0.96,
        "trajectory_score": 1.0,
        "convergence_score": 0.9,
        "is_suppressed": false,
        "feedback": null
      },
      {
        "id": 737,
        "zone_id": "zone_mumbai",
        "zone_name": "Mumbai Coast",
        "timestamp": "2026-04-04T23:00:00+00:00",
        "severity": "critical",
        "priority_score": 0.985,
        "title": "Multi-Signal Anomaly at Mumbai Coast",
        "description": "TURBIDITY: 18.50 (above expected 16.51, deviation: 12.1%); PH: 8.09 (above expected 8.02, deviation: 1.0%); SST: 33.99 (above expected 31.52, deviation: 7.8%); CHLOROPHYLL: 1.38 (below expected 1.72, deviation: 19.6%) | CONVERGENCE: 4 signals agree",
        "signals_involved": [
          "turbidity",
          "ph",
          "sst",
          "chlorophyll"
        ],
        "magnitude_score": 1.0,
        "recency_score": 1.0,
        "trajectory_score": 0.207,
        "convergence_score": 0.9,
        "is_suppressed": false,
        "feedback": null
      }
    ],
    "zones_requiring_attention": [
      "zone_mumbai"
    ],
    "system_confidence": 0.5714285714285714
  },
  "/api/agent-logs?limit=50": {
    "total_logs": 13,
    "reasoning_chains": 1,
    "logs": [
      {
        "timestamp": "2026-04-04T17:43:55.319327+00:00",
        "agent": "\u23f0 Scheduler",
        "action": "CYCLE",
        "details": "Ingestion cycle #1 complete. Next ingestion in 6 hours.",
        "zone_id": null,
        "severity": "info"
      },
      {
        "timestamp": "2026-04-04T17:43:55.319326+00:00",
        "agent": "\ud83d\udd34 Explanation Agent",
        "action": "BRIEFING",
        "details": "Generated situational briefing via Gemini LLM",
        "zone_id": null,
        "severity": "info"
      },
      {
        "timestamp": "2026-04-04T17:43:55.319324+00:00",
        "agent": "\ud83d\udcb0 Impact Agent",
        "action": "ESTIMATE",
        "details": "Total economic impact: \u20b9576 crore. 48,000 fishing families at risk",
        "zone_id": null,
        "severity": "warning"
      },
      {
        "timestamp": "2026-04-04T17:43:55.319323+00:00",
        "agent": "\ud83d\udd17 Cascade Agent",
        "action": "PREDICT",
        "details": "Mumbai Coast anomaly \u2192 Goa Coast at risk in 1-3 days (85% probability)",
        "zone_id": "zone_mumbai",
        "severity": "warning"
      },
      {
        "timestamp": "2026-04-04T17:43:55.319321+00:00",
        "agent": "\ud83d\udfe3 Memory Agent",
        "action": "SENSITIVITY",
        "details": "zone_sundarbans sensitivity adjusted: 1.0 \u2192 0.85 (chronic chlorophyll noise)",
        "zone_id": "zone_sundarbans",
        "severity": "info"
      },
      {
        "timestamp": "2026-04-04T17:43:55.319320+00:00",
        "agent": "\ud83d\udfe1 Decision Agent",
        "action": "SUPPRESS",
        "details": "Suppressed low-confidence alert for zone_kutch (confidence: 0.32 < 0.40 floor)",
        "zone_id": "zone_kutch",
        "severity": "info"
      },
      {
        "timestamp": "2026-04-04T17:43:55.319318+00:00",
        "agent": "\ud83d\udfe1 Decision Agent",
        "action": "ALERT",
        "details": "Generated HIGH alert: 'Thermal Buildup' (priority: 0.87)",
        "zone_id": "zone_mumbai",
        "severity": "warning"
      },
      {
        "timestamp": "2026-04-04T17:43:55.319316+00:00",
        "agent": "\ud83d\udfe1 Decision Agent",
        "action": "EVALUATE",
        "details": "Scoring anomalies: magnitude=0.91, recency=0.85, trajectory=0.78",
        "zone_id": "zone_mumbai",
        "severity": "info"
      },
      {
        "timestamp": "2026-04-04T17:43:55.319314+00:00",
        "agent": "\ud83d\udd35 Analysis Agent",
        "action": "ANOMALY",
        "details": "Chlorophyll surge: zone_sundarbans, +4.2 mg/m\u00b3, z-score=2.8",
        "zone_id": "zone_sundarbans",
        "severity": "warning"
      },
      {
        "timestamp": "2026-04-04T17:43:55.319313+00:00",
        "agent": "\ud83d\udd35 Analysis Agent",
        "action": "ANOMALY",
        "details": "SST anomaly detected: zone_mumbai, +2.3\u00b0C deviation, z-score=3.1",
        "zone_id": "zone_mumbai",
        "severity": "warning"
      },
      {
        "timestamp": "2026-04-04T17:43:55.319311+00:00",
        "agent": "\ud83d\udd35 Analysis Agent",
        "action": "TRAIN",
        "details": "Retraining Isolation Forest on 90-day sliding window",
        "zone_id": null,
        "severity": "info"
      },
      {
        "timestamp": "2026-04-04T17:43:55.319307+00:00",
        "agent": "\ud83d\udfe2 Data Agent",
        "action": "COMPLETE",
        "details": "Ingested 8 zones \u00d7 5 signals. 3 partial readings (ERDDAP timeout).",
        "zone_id": null,
        "severity": "info"
      },
      {
        "timestamp": "2026-04-04T17:43:55.319284+00:00",
        "agent": "\ud83d\udfe2 Data Agent",
        "action": "INGEST",
        "details": "Fetching real-time data from NOAA ERDDAP, OpenAQ, Open-Meteo",
        "zone_id": null,
        "severity": "info"
      }
    ],
    "agent_activity": {
      "\u23f0 Scheduler": 1,
      "\ud83d\udd34 Explanation Agent": 1,
      "\ud83d\udcb0 Impact Agent": 1,
      "\ud83d\udd17 Cascade Agent": 1,
      "\ud83d\udfe3 Memory Agent": 1,
      "\ud83d\udfe1 Decision Agent": 3,
      "\ud83d\udd35 Analysis Agent": 3,
      "\ud83d\udfe2 Data Agent": 2
    }
  },
  "/api/zones/zone_mumbai": {
    "id": "zone_mumbai",
    "name": "Mumbai Coast",
    "region": "Arabian Sea",
    "lat": 19.076,
    "lng": 72.8777,
    "description": "Major port city coast, heavy shipping traffic, industrial discharge",
    "current_sensitivity": 1.1976,
    "alert_count_24h": 11,
    "anomaly_score": 0.088
  },
  "/api/zones/zone_mumbai/readings?limit=24": {
    "zone_id": "zone_mumbai",
    "zone_name": "Mumbai Coast",
    "total_readings": 4278,
    "readings": [
      {
        "timestamp": "2026-01-05T09:00:00",
        "zone_id": "zone_mumbai",
        "sst": 28.677,
        "chlorophyll": 1.1888,
        "wind_speed": 4.96,
        "ph": 8.117,
        "turbidity": 14.15
      },
      {
        "timestamp": "2026-01-05T10:00:00",
        "zone_id": "zone_mumbai",
        "sst": 28.242,
        "chlorophyll": 1.1889,
        "wind_speed": 3.34,
        "ph": 8.088,
        "turbidity": 12.41
      },
      {
        "timestamp": "2026-01-05T11:00:00",
        "zone_id": "zone_mumbai",
        "sst": 28.464,
        "chlorophyll": 1.1599,
        "wind_speed": 4.58,
        "ph": 8.132,
        "turbidity": 11.5
      },
      {
        "timestamp": "2026-01-05T12:00:00",
        "zone_id": "zone_mumbai",
        "sst": 28.075,
        "chlorophyll": 0.9441,
        "wind_speed": 3.59,
        "ph": 8.093,
        "turbidity": 11.37
      },
      {
        "timestamp": "2026-01-05T13:00:00",
        "zone_id": "zone_mumbai",
        "sst": 27.905,
        "chlorophyll": 0.9572,
        "wind_speed": 2.98,
        "ph": 8.076,
        "turbidity": 12.23
      },
      {
        "timestamp": "2026-01-05T14:00:00",
        "zone_id": "zone_mumbai",
        "sst": 27.669,
        "chlorophyll": 0.9015,
        "wind_speed": 3.75,
        "ph": 8.065,
        "turbidity": 9.31
      },
      {
        "timestamp": "2026-01-05T15:00:00",
        "zone_id": "zone_mumbai",
        "sst": 27.884,
        "chlorophyll": 0.9939,
        "wind_speed": 2.64,
        "ph": 8.071,
        "turbidity": 10.21
      },
      {
        "timestamp": "2026-01-05T16:00:00",
        "zone_id": "zone_mumbai",
        "sst": 27.464,
        "chlorophyll": 1.0146,
        "wind_speed": 5.06,
        "ph": 8.093,
        "turbidity": 12.47
      },
      {
        "timestamp": "2026-01-05T17:00:00",
        "zone_id": "zone_mumbai",
        "sst": 27.524,
        "chlorophyll": 0.7022,
        "wind_speed": 3.4,
        "ph": 8.09,
        "turbidity": 13.24
      },
      {
        "timestamp": "2026-01-05T18:00:00",
        "zone_id": "zone_mumbai",
        "sst": 27.352,
        "chlorophyll": 0.8482,
        "wind_speed": 2.48,
        "ph": 8.084,
        "turbidity": 7.48
      },
      {
        "timestamp": "2026-01-05T19:00:00",
        "zone_id": "zone_mumbai",
        "sst": 27.224,
        "chlorophyll": 0.8759,
        "wind_speed": 1.98,
        "ph": 8.077,
        "turbidity": 11.11
      },
      {
        "timestamp": "2026-01-05T20:00:00",
        "zone_id": "zone_mumbai",
        "sst": 27.543,
        "chlorophyll": 0.9741,
        "wind_speed": 4.8,
        "ph": 8.067,
        "turbidity": 11.24
      },
      {
        "timestamp": "2026-01-05T21:00:00",
        "zone_id": "zone_mumbai",
        "sst": 27.584,
        "chlorophyll": 0.7923,
        "wind_speed": 2.16,
        "ph": 8.076,
        "turbidity": 11.77
      },
      {
        "timestamp": "2026-01-05T22:00:00",
        "zone_id": "zone_mumbai",
        "sst": 27.621,
        "chlorophyll": 0.9831,
        "wind_speed": 3.78,
        "ph": 8.07,
        "turbidity": 12.12
      },
      {
        "timestamp": "2026-01-05T23:00:00",
        "zone_id": "zone_mumbai",
        "sst": 28.057,
        "chlorophyll": 0.9073,
        "wind_speed": 3.62,
        "ph": 8.092,
        "turbidity": 11.95
      },
      {
        "timestamp": "2026-01-06T00:00:00",
        "zone_id": "zone_mumbai",
        "sst": 28.445,
        "chlorophyll": 1.0533,
        "wind_speed": 4.37,
        "ph": 8.13,
        "turbidity": 12.69
      },
      {
        "timestamp": "2026-01-06T01:00:00",
        "zone_id": "zone_mumbai",
        "sst": 28.341,
        "chlorophyll": 1.1543,
        "wind_speed": 5.12,
        "ph": 8.107,
        "turbidity": 15.07
      },
      {
        "timestamp": "2026-01-06T02:00:00",
        "zone_id": "zone_mumbai",
        "sst": 28.583,
        "chlorophyll": 1.359,
        "wind_speed": 3.6,
        "ph": 8.106,
        "turbidity": 13.62
      },
      {
        "timestamp": "2026-01-06T03:00:00",
        "zone_id": "zone_mumbai",
        "sst": 28.747,
        "chlorophyll": 1.3638,
        "wind_speed": 5.56,
        "ph": 8.098,
        "turbidity": 12.74
      },
      {
        "timestamp": "2026-01-06T04:00:00",
        "zone_id": "zone_mumbai",
        "sst": 28.838,
        "chlorophyll": 1.1192,
        "wind_speed": 7.58,
        "ph": 8.126,
        "turbidity": 14.93
      },
      {
        "timestamp": "2026-01-06T05:00:00",
        "zone_id": "zone_mumbai",
        "sst": 28.903,
        "chlorophyll": 1.2936,
        "wind_speed": 5.41,
        "ph": 8.103,
        "turbidity": 15.3
      },
      {
        "timestamp": "2026-01-06T06:00:00",
        "zone_id": "zone_mumbai",
        "sst": 28.682,
        "chlorophyll": 1.2329,
        "wind_speed": 5.0,
        "ph": 8.147,
        "turbidity": 14.29
      },
      {
        "timestamp": "2026-01-06T07:00:00",
        "zone_id": "zone_mumbai",
        "sst": 28.528,
        "chlorophyll": 1.27,
        "wind_speed": 5.47,
        "ph": 8.129,
        "turbidity": 13.34
      },
      {
        "timestamp": "2026-01-06T08:00:00",
        "zone_id": "zone_mumbai",
        "sst": 28.842,
        "chlorophyll": 1.2282,
        "wind_speed": 6.77,
        "ph": 8.132,
        "turbidity": 11.57
      }
    ]
  },
  "/api/rootcause/zone_mumbai": {
    "zone_id": "zone_mumbai",
    "zone_name": "Mumbai Coast",
    "analysis_window": "48 hours",
    "deviations": {
      "sst": -0.31,
      "chlorophyll": -0.13,
      "wind_speed": -1.167,
      "ph": -0.004,
      "turbidity": -2.509
    },
    "anomalous_signals": [],
    "root_causes": [],
    "primary_cause": {
      "cause": "No significant causal pattern detected",
      "mechanism": "Current deviations are within normal variability range",
      "confidence": 0.5
    },
    "total_causes_identified": 0
  },
  "/api/cascade?source_zone=zone_mumbai": {
    "total_predictions": 5,
    "active_cascades": 0,
    "predictions": [
      {
        "source_zone_id": "zone_mumbai",
        "source_zone_name": "Mumbai Coast",
        "target_zone_id": "zone_goa",
        "target_zone_name": "Goa Coast",
        "cascade_probability": 0.91,
        "adjacency_strength": 0.85,
        "propagation_days_min": 1,
        "propagation_days_max": 3,
        "cascading_signals": [
          "chlorophyll",
          "wind_speed",
          "sst"
        ],
        "source_severity": "critical",
        "source_priority_score": 1.0,
        "cascade_in_progress": false,
        "mechanism": "West Indian Coastal Current (southward flow)",
        "recommended_action": "URGENT: Deploy monitoring buoys at Goa Coast. Issue pre-emptive advisory to local fisheries."
      },
      {
        "source_zone_id": "zone_mumbai",
        "source_zone_name": "Mumbai Coast",
        "target_zone_id": "zone_kutch",
        "target_zone_name": "Gulf of Kutch",
        "cascade_probability": 0.82,
        "adjacency_strength": 0.7,
        "propagation_days_min": 1,
        "propagation_days_max": 3,
        "cascading_signals": [
          "chlorophyll",
          "wind_speed",
          "sst"
        ],
        "source_severity": "critical",
        "source_priority_score": 1.0,
        "cascade_in_progress": false,
        "mechanism": "Arabian Sea tidal exchange",
        "recommended_action": "URGENT: Deploy monitoring buoys at Gulf of Kutch. Issue pre-emptive advisory to local fisheries."
      },
      {
        "source_zone_id": "zone_mumbai",
        "source_zone_name": "Mumbai Coast",
        "target_zone_id": "zone_kochi",
        "target_zone_name": "Kochi Coast",
        "cascade_probability": 0.73,
        "adjacency_strength": 0.55,
        "propagation_days_min": 3,
        "propagation_days_max": 7,
        "cascading_signals": [
          "chlorophyll",
          "wind_speed",
          "sst"
        ],
        "source_severity": "critical",
        "source_priority_score": 1.0,
        "cascade_in_progress": false,
        "mechanism": "Cross-basin atmospheric teleconnection",
        "recommended_action": "URGENT: Deploy monitoring buoys at Kochi Coast. Issue pre-emptive advisory to local fisheries."
      },
      {
        "source_zone_id": "zone_mumbai",
        "source_zone_name": "Mumbai Coast",
        "target_zone_id": "zone_chennai",
        "target_zone_name": "Chennai Coast",
        "cascade_probability": 0.52,
        "adjacency_strength": 0.2,
        "propagation_days_min": 7,
        "propagation_days_max": 14,
        "cascading_signals": [
          "chlorophyll",
          "sst"
        ],
        "source_severity": "critical",
        "source_priority_score": 1.0,
        "cascade_in_progress": false,
        "mechanism": "Cross-basin atmospheric teleconnection",
        "recommended_action": "WATCH: Increase monitoring frequency at Chennai Coast. Notify regional coordinator."
      },
      {
        "source_zone_id": "zone_mumbai",
        "source_zone_name": "Mumbai Coast",
        "target_zone_id": "zone_vizag",
        "target_zone_name": "Visakhapatnam Coast",
        "cascade_probability": 0.49,
        "adjacency_strength": 0.15,
        "propagation_days_min": 14,
        "propagation_days_max": 30,
        "cascading_signals": [
          "chlorophyll",
          "sst"
        ],
        "source_severity": "critical",
        "source_priority_score": 1.0,
        "cascade_in_progress": false,
        "mechanism": "Cross-basin atmospheric teleconnection",
        "recommended_action": "MONITOR: Track signals at Visakhapatnam Coast for early confirmation."
      }
    ]
  },
  "/api/impact/zone_mumbai?severity=0.5&duration_days=7": {
    "zone_id": "zone_mumbai",
    "zone_name": "Mumbai Coast",
    "severity": 0.5,
    "duration_days": 7,
    "signals_analyzed": [
      "ph",
      "sst"
    ],
    "economic_impact": {
      "total_impact_crore": 56.56,
      "fishing_impact_crore": 4.5,
      "shipping_impact_crore": 18.59,
      "tourism_impact_crore": 33.47,
      "currency": "INR",
      "unit": "crore (1 crore = 10 million)"
    },
    "social_impact": {
      "fishing_families_affected": 10200,
      "population_affected_lakh": 2.04,
      "key_industries_at_risk": [
        "Fishing",
        "Shipping (JNPT)",
        "Coastal Tourism",
        "Salt Pans"
      ],
      "protected_areas_at_risk": [
        "Thane Creek Flamingo Sanctuary"
      ]
    },
    "vulnerability_index": 0.85,
    "impact_summary": "The moderate acidification and thermal stress event at Mumbai Coast has an estimated economic impact of \u20b956.56 crore, potentially affecting 10,200 fishing families. Immediate advisory recommended."
  },
  "/api/time-to-risk/zone_mumbai": {
    "zone_id": "zone_mumbai",
    "zone_name": "Mumbai Coast",
    "analysis_window": "7 days of trend data",
    "projection_horizon": "7 days forward",
    "warnings": [
      {
        "signal": "sst",
        "current_value": 29.443,
        "baseline": 28.5,
        "current_deviation": 0.943,
        "trend": "increasing",
        "rate_per_hour": 0.01017,
        "rate_per_day": 0.244,
        "time_to_risk_levels": {
          "low": 5.6,
          "medium": 103.9
        },
        "human_readable": "SST increasing at 0.24/day \u2014 will reach LOW in ~6 hours (0.2 days)"
      },
      {
        "signal": "wind_speed",
        "current_value": 6.38,
        "baseline": 5.5,
        "current_deviation": 0.88,
        "trend": "increasing",
        "rate_per_hour": 0.01323,
        "rate_per_day": 0.318,
        "time_to_risk_levels": {
          "low": 84.6
        },
        "human_readable": "WIND_SPEED increasing at 0.32/day \u2014 will reach LOW in ~85 hours (3.5 days)"
      },
      {
        "signal": "turbidity",
        "current_value": 13.48,
        "baseline": 15.0,
        "current_deviation": -1.52,
        "trend": "increasing",
        "rate_per_hour": 0.02156,
        "rate_per_day": 0.517,
        "time_to_risk_levels": {
          "low": 161.4
        },
        "human_readable": "TURBIDITY increasing at 0.52/day \u2014 will reach LOW in ~161 hours (6.7 days)"
      }
    ],
    "summary": {
      "total_signals_analyzed": 5,
      "signals_trending_to_risk": 3,
      "already_at_risk": 0,
      "risk_within_48h": 1,
      "overall_urgency": "HIGH"
    }
  },
  "/api/memory/zone_mumbai": {
    "zone_id": "zone_mumbai",
    "zone_name": "Mumbai Coast",
    "current_anomaly_signals": [
      "ph",
      "sst"
    ],
    "current_severity": 6.3,
    "similar_events": [
      {
        "date": "2026-04-04",
        "days_ago": 1,
        "similarity_score": 0.509,
        "signals_involved": [
          "turbidity",
          "wind_speed",
          "sst",
          "chlorophyll",
          "ph"
        ],
        "avg_severity": 4.23,
        "num_anomalies": 498,
        "outcome": "Confirmed event",
        "signals_in_common": [
          "ph",
          "sst"
        ]
      }
    ],
    "insight": "\u26a0\ufe0f Similar pattern detected: This matches an event from 1 days ago (similarity: 51%). Outcome then: Confirmed event. Common signals: ph, sst."
  },
  "/api/zones/zone_goa": {
    "id": "zone_goa",
    "name": "Goa Coast",
    "region": "Arabian Sea",
    "lat": 15.2993,
    "lng": 73.8142,
    "description": "Tourist coast, coral reef proximity, fishing grounds",
    "current_sensitivity": 1.0,
    "alert_count_24h": 25,
    "anomaly_score": 0.057
  },
  "/api/zones/zone_goa/readings?limit=24": {
    "zone_id": "zone_goa",
    "zone_name": "Goa Coast",
    "total_readings": 2190,
    "readings": [
      {
        "timestamp": "2026-01-05T09:00:00",
        "zone_id": "zone_goa",
        "sst": 28.79,
        "chlorophyll": 0.7882,
        "wind_speed": 3.79,
        "ph": 8.173,
        "turbidity": 9.01
      },
      {
        "timestamp": "2026-01-05T10:00:00",
        "zone_id": "zone_goa",
        "sst": 28.832,
        "chlorophyll": 0.8316,
        "wind_speed": 4.3,
        "ph": 8.169,
        "turbidity": 6.2
      },
      {
        "timestamp": "2026-01-05T11:00:00",
        "zone_id": "zone_goa",
        "sst": 28.922,
        "chlorophyll": 0.7952,
        "wind_speed": 4.13,
        "ph": 8.145,
        "turbidity": 5.98
      },
      {
        "timestamp": "2026-01-05T12:00:00",
        "zone_id": "zone_goa",
        "sst": 28.574,
        "chlorophyll": 0.7307,
        "wind_speed": 2.61,
        "ph": 8.149,
        "turbidity": 6.83
      },
      {
        "timestamp": "2026-01-05T13:00:00",
        "zone_id": "zone_goa",
        "sst": 28.365,
        "chlorophyll": 0.7237,
        "wind_speed": 1.84,
        "ph": 8.138,
        "turbidity": 6.74
      },
      {
        "timestamp": "2026-01-05T14:00:00",
        "zone_id": "zone_goa",
        "sst": 27.876,
        "chlorophyll": 0.8465,
        "wind_speed": 2.47,
        "ph": 8.168,
        "turbidity": 6.28
      },
      {
        "timestamp": "2026-01-05T15:00:00",
        "zone_id": "zone_goa",
        "sst": 27.939,
        "chlorophyll": 0.6821,
        "wind_speed": 2.18,
        "ph": 8.14,
        "turbidity": 6.81
      },
      {
        "timestamp": "2026-01-05T16:00:00",
        "zone_id": "zone_goa",
        "sst": 27.937,
        "chlorophyll": 0.5189,
        "wind_speed": 2.35,
        "ph": 8.14,
        "turbidity": 5.42
      },
      {
        "timestamp": "2026-01-05T17:00:00",
        "zone_id": "zone_goa",
        "sst": 27.705,
        "chlorophyll": 0.6587,
        "wind_speed": 3.7,
        "ph": 8.155,
        "turbidity": 6.16
      },
      {
        "timestamp": "2026-01-05T18:00:00",
        "zone_id": "zone_goa",
        "sst": 27.507,
        "chlorophyll": 0.5888,
        "wind_speed": 1.9,
        "ph": 8.133,
        "turbidity": 7.86
      },
      {
        "timestamp": "2026-01-05T19:00:00",
        "zone_id": "zone_goa",
        "sst": 27.529,
        "chlorophyll": 0.682,
        "wind_speed": 1.94,
        "ph": 8.12,
        "turbidity": 6.1
      },
      {
        "timestamp": "2026-01-05T20:00:00",
        "zone_id": "zone_goa",
        "sst": 27.612,
        "chlorophyll": 0.671,
        "wind_speed": 3.79,
        "ph": 8.125,
        "turbidity": 8.74
      },
      {
        "timestamp": "2026-01-05T21:00:00",
        "zone_id": "zone_goa",
        "sst": 28.116,
        "chlorophyll": 0.6422,
        "wind_speed": 3.1,
        "ph": 8.136,
        "turbidity": 7.13
      },
      {
        "timestamp": "2026-01-05T22:00:00",
        "zone_id": "zone_goa",
        "sst": 28.137,
        "chlorophyll": 0.7078,
        "wind_speed": 2.99,
        "ph": 8.166,
        "turbidity": 8.85
      },
      {
        "timestamp": "2026-01-05T23:00:00",
        "zone_id": "zone_goa",
        "sst": 28.317,
        "chlorophyll": 0.6924,
        "wind_speed": 2.7,
        "ph": 8.15,
        "turbidity": 7.44
      },
      {
        "timestamp": "2026-01-06T00:00:00",
        "zone_id": "zone_goa",
        "sst": 28.774,
        "chlorophyll": 0.7647,
        "wind_speed": 3.72,
        "ph": 8.13,
        "turbidity": 6.38
      },
      {
        "timestamp": "2026-01-06T01:00:00",
        "zone_id": "zone_goa",
        "sst": 28.659,
        "chlorophyll": 0.8542,
        "wind_speed": 3.77,
        "ph": 8.177,
        "turbidity": 7.53
      },
      {
        "timestamp": "2026-01-06T02:00:00",
        "zone_id": "zone_goa",
        "sst": 28.92,
        "chlorophyll": 0.7746,
        "wind_speed": 4.14,
        "ph": 8.151,
        "turbidity": 8.17
      },
      {
        "timestamp": "2026-01-06T03:00:00",
        "zone_id": "zone_goa",
        "sst": 29.868,
        "chlorophyll": 0.8723,
        "wind_speed": 2.59,
        "ph": 8.161,
        "turbidity": 6.44
      },
      {
        "timestamp": "2026-01-06T04:00:00",
        "zone_id": "zone_goa",
        "sst": 29.507,
        "chlorophyll": 0.7473,
        "wind_speed": 4.97,
        "ph": 8.167,
        "turbidity": 7.49
      },
      {
        "timestamp": "2026-01-06T05:00:00",
        "zone_id": "zone_goa",
        "sst": 29.354,
        "chlorophyll": 0.7443,
        "wind_speed": 4.5,
        "ph": 8.164,
        "turbidity": 7.76
      },
      {
        "timestamp": "2026-01-06T06:00:00",
        "zone_id": "zone_goa",
        "sst": 29.3,
        "chlorophyll": 0.8829,
        "wind_speed": 4.3,
        "ph": 8.171,
        "turbidity": 7.88
      },
      {
        "timestamp": "2026-01-06T07:00:00",
        "zone_id": "zone_goa",
        "sst": 29.753,
        "chlorophyll": 0.8357,
        "wind_speed": 3.28,
        "ph": 8.179,
        "turbidity": 7.71
      },
      {
        "timestamp": "2026-01-06T08:00:00",
        "zone_id": "zone_goa",
        "sst": 29.493,
        "chlorophyll": 0.7272,
        "wind_speed": 3.48,
        "ph": 8.181,
        "turbidity": 8.84
      }
    ]
  },
  "/api/rootcause/zone_goa": {
    "zone_id": "zone_goa",
    "zone_name": "Goa Coast",
    "analysis_window": "48 hours",
    "deviations": {
      "sst": -0.366,
      "chlorophyll": -0.06,
      "wind_speed": -1.161,
      "ph": 0.005,
      "turbidity": -1.092
    },
    "anomalous_signals": [],
    "root_causes": [],
    "primary_cause": {
      "cause": "No significant causal pattern detected",
      "mechanism": "Current deviations are within normal variability range",
      "confidence": 0.5
    },
    "total_causes_identified": 0
  },
  "/api/cascade?source_zone=zone_goa": {
    "total_predictions": 5,
    "active_cascades": 0,
    "predictions": [
      {
        "source_zone_id": "zone_goa",
        "source_zone_name": "Goa Coast",
        "target_zone_id": "zone_mumbai",
        "target_zone_name": "Mumbai Coast",
        "cascade_probability": 0.83,
        "adjacency_strength": 0.75,
        "propagation_days_min": 1,
        "propagation_days_max": 3,
        "cascading_signals": [
          "wind_speed",
          "chlorophyll",
          "sst"
        ],
        "source_severity": "critical",
        "source_priority_score": 0.922,
        "cascade_in_progress": false,
        "mechanism": "Shared Arabian Sea basin circulation",
        "recommended_action": "URGENT: Deploy monitoring buoys at Mumbai Coast. Issue pre-emptive advisory to local fisheries."
      },
      {
        "source_zone_id": "zone_goa",
        "source_zone_name": "Goa Coast",
        "target_zone_id": "zone_kochi",
        "target_zone_name": "Kochi Coast",
        "cascade_probability": 0.8,
        "adjacency_strength": 0.7,
        "propagation_days_min": 1,
        "propagation_days_max": 3,
        "cascading_signals": [
          "wind_speed",
          "chlorophyll",
          "sst"
        ],
        "source_severity": "critical",
        "source_priority_score": 0.922,
        "cascade_in_progress": false,
        "mechanism": "West Indian Coastal Current (monsoon-driven)",
        "recommended_action": "URGENT: Deploy monitoring buoys at Kochi Coast. Issue pre-emptive advisory to local fisheries."
      },
      {
        "source_zone_id": "zone_goa",
        "source_zone_name": "Goa Coast",
        "target_zone_id": "zone_kutch",
        "target_zone_name": "Gulf of Kutch",
        "cascade_probability": 0.68,
        "adjacency_strength": 0.5,
        "propagation_days_min": 3,
        "propagation_days_max": 7,
        "cascading_signals": [
          "chlorophyll",
          "sst"
        ],
        "source_severity": "critical",
        "source_priority_score": 0.922,
        "cascade_in_progress": false,
        "mechanism": "Shared Arabian Sea basin circulation",
        "recommended_action": "WATCH: Increase monitoring frequency at Gulf of Kutch. Notify regional coordinator."
      },
      {
        "source_zone_id": "zone_goa",
        "source_zone_name": "Goa Coast",
        "target_zone_id": "zone_chennai",
        "target_zone_name": "Chennai Coast",
        "cascade_probability": 0.53,
        "adjacency_strength": 0.25,
        "propagation_days_min": 7,
        "propagation_days_max": 14,
        "cascading_signals": [
          "chlorophyll",
          "sst"
        ],
        "source_severity": "critical",
        "source_priority_score": 0.922,
        "cascade_in_progress": false,
        "mechanism": "Cross-basin atmospheric teleconnection",
        "recommended_action": "WATCH: Increase monitoring frequency at Chennai Coast. Notify regional coordinator."
      },
      {
        "source_zone_id": "zone_goa",
        "source_zone_name": "Goa Coast",
        "target_zone_id": "zone_vizag",
        "target_zone_name": "Visakhapatnam Coast",
        "cascade_probability": 0.47,
        "adjacency_strength": 0.15,
        "propagation_days_min": 14,
        "propagation_days_max": 30,
        "cascading_signals": [
          "chlorophyll",
          "sst"
        ],
        "source_severity": "critical",
        "source_priority_score": 0.922,
        "cascade_in_progress": false,
        "mechanism": "Cross-basin atmospheric teleconnection",
        "recommended_action": "MONITOR: Track signals at Visakhapatnam Coast for early confirmation."
      }
    ]
  },
  "/api/impact/zone_goa?severity=0.5&duration_days=7": {
    "zone_id": "zone_goa",
    "zone_name": "Goa Coast",
    "severity": 0.5,
    "duration_days": 7,
    "signals_analyzed": [
      "wind_speed",
      "ph",
      "sst"
    ],
    "economic_impact": {
      "total_impact_crore": 108.08,
      "fishing_impact_crore": 1.51,
      "shipping_impact_crore": 12.86,
      "tourism_impact_crore": 93.71,
      "currency": "INR",
      "unit": "crore (1 crore = 10 million)"
    },
    "social_impact": {
      "fishing_families_affected": 2100,
      "population_affected_lakh": 0.42,
      "key_industries_at_risk": [
        "Tourism",
        "Fishing",
        "Iron Ore Export"
      ],
      "protected_areas_at_risk": [
        "Dr. Salim Ali Bird Sanctuary",
        "Cotigao Wildlife Sanctuary"
      ]
    },
    "vulnerability_index": 0.7,
    "impact_summary": "The moderate high wind and acidification event at Goa Coast has an estimated economic impact of \u20b9108.08 crore, potentially affecting 2,100 fishing families. Immediate advisory recommended."
  },
  "/api/time-to-risk/zone_goa": {
    "zone_id": "zone_goa",
    "zone_name": "Goa Coast",
    "analysis_window": "7 days of trend data",
    "projection_horizon": "7 days forward",
    "warnings": [
      {
        "signal": "sst",
        "current_value": 29.782,
        "baseline": 29.0,
        "current_deviation": 0.782,
        "trend": "increasing",
        "rate_per_hour": 0.00814,
        "rate_per_day": 0.195,
        "time_to_risk_levels": {
          "low": 26.8,
          "medium": 149.6
        },
        "human_readable": "SST increasing at 0.20/day \u2014 will reach LOW in ~27 hours (1.1 days)"
      },
      {
        "signal": "wind_speed",
        "current_value": 5.18,
        "baseline": 4.5,
        "current_deviation": 0.68,
        "trend": "increasing",
        "rate_per_hour": 0.01187,
        "rate_per_day": 0.285,
        "time_to_risk_levels": {
          "low": 111.2
        },
        "human_readable": "WIND_SPEED increasing at 0.28/day \u2014 will reach LOW in ~111 hours (4.6 days)"
      }
    ],
    "summary": {
      "total_signals_analyzed": 5,
      "signals_trending_to_risk": 2,
      "already_at_risk": 0,
      "risk_within_48h": 1,
      "overall_urgency": "HIGH"
    }
  },
  "/api/memory/zone_goa": {
    "zone_id": "zone_goa",
    "zone_name": "Goa Coast",
    "current_anomaly_signals": [
      "wind_speed",
      "ph",
      "sst"
    ],
    "current_severity": 5.83,
    "similar_events": [
      {
        "date": "2026-04-03",
        "days_ago": 2,
        "similarity_score": 0.747,
        "signals_involved": [
          "turbidity",
          "wind_speed",
          "sst",
          "chlorophyll",
          "ph"
        ],
        "avg_severity": 5.65,
        "num_anomalies": 102,
        "outcome": "Unknown",
        "signals_in_common": [
          "ph",
          "wind_speed",
          "sst"
        ]
      },
      {
        "date": "2026-04-04",
        "days_ago": 1,
        "similarity_score": 0.711,
        "signals_involved": [
          "turbidity",
          "chlorophyll",
          "wind_speed",
          "sst",
          "ph"
        ],
        "avg_severity": 5.13,
        "num_anomalies": 101,
        "outcome": "Unknown",
        "signals_in_common": [
          "ph",
          "wind_speed",
          "sst"
        ]
      },
      {
        "date": "2026-03-07",
        "days_ago": 29,
        "similarity_score": 0.644,
        "signals_involved": [
          "ph",
          "wind_speed"
        ],
        "avg_severity": 3.56,
        "num_anomalies": 2,
        "outcome": "Unknown",
        "signals_in_common": [
          "wind_speed",
          "ph"
        ]
      },
      {
        "date": "2026-01-19",
        "days_ago": 76,
        "similarity_score": 0.641,
        "signals_involved": [
          "wind_speed",
          "ph"
        ],
        "avg_severity": 3.52,
        "num_anomalies": 2,
        "outcome": "Unknown",
        "signals_in_common": [
          "ph",
          "wind_speed"
        ]
      },
      {
        "date": "2026-03-09",
        "days_ago": 27,
        "similarity_score": 0.626,
        "signals_involved": [
          "wind_speed",
          "ph"
        ],
        "avg_severity": 3.29,
        "num_anomalies": 2,
        "outcome": "Unknown",
        "signals_in_common": [
          "ph",
          "wind_speed"
        ]
      }
    ],
    "insight": "\u26a0\ufe0f Similar pattern detected: This matches an event from 2 days ago (similarity: 75%). Outcome then: Unknown. Common signals: ph, wind_speed, sst."
  },
  "/api/zones/zone_kochi": {
    "id": "zone_kochi",
    "name": "Kochi Coast",
    "region": "Indian Ocean",
    "lat": 9.9312,
    "lng": 76.2673,
    "description": "Backwaters ecosystem, major fishing port, monsoon-exposed",
    "current_sensitivity": 1.0,
    "alert_count_24h": 5,
    "anomaly_score": 0.083
  },
  "/api/zones/zone_kochi/readings?limit=24": {
    "zone_id": "zone_kochi",
    "zone_name": "Kochi Coast",
    "total_readings": 2190,
    "readings": [
      {
        "timestamp": "2026-01-05T09:00:00",
        "zone_id": "zone_kochi",
        "sst": 29.285,
        "chlorophyll": 1.2876,
        "wind_speed": 3.24,
        "ph": 8.086,
        "turbidity": 11.54
      },
      {
        "timestamp": "2026-01-05T10:00:00",
        "zone_id": "zone_kochi",
        "sst": 29.353,
        "chlorophyll": 1.5677,
        "wind_speed": 3.33,
        "ph": 8.053,
        "turbidity": 9.94
      },
      {
        "timestamp": "2026-01-05T11:00:00",
        "zone_id": "zone_kochi",
        "sst": 29.306,
        "chlorophyll": 1.5644,
        "wind_speed": 2.24,
        "ph": 8.04,
        "turbidity": 10.54
      },
      {
        "timestamp": "2026-01-05T12:00:00",
        "zone_id": "zone_kochi",
        "sst": 28.896,
        "chlorophyll": 1.2833,
        "wind_speed": 2.64,
        "ph": 8.064,
        "turbidity": 8.76
      },
      {
        "timestamp": "2026-01-05T13:00:00",
        "zone_id": "zone_kochi",
        "sst": 28.775,
        "chlorophyll": 1.2336,
        "wind_speed": 2.08,
        "ph": 8.047,
        "turbidity": 10.98
      },
      {
        "timestamp": "2026-01-05T14:00:00",
        "zone_id": "zone_kochi",
        "sst": 28.34,
        "chlorophyll": 1.161,
        "wind_speed": 1.23,
        "ph": 8.019,
        "turbidity": 6.47
      },
      {
        "timestamp": "2026-01-05T15:00:00",
        "zone_id": "zone_kochi",
        "sst": 28.657,
        "chlorophyll": 1.0636,
        "wind_speed": 2.29,
        "ph": 8.032,
        "turbidity": 9.33
      },
      {
        "timestamp": "2026-01-05T16:00:00",
        "zone_id": "zone_kochi",
        "sst": 28.437,
        "chlorophyll": 1.1367,
        "wind_speed": 1.44,
        "ph": 8.018,
        "turbidity": 8.52
      },
      {
        "timestamp": "2026-01-05T17:00:00",
        "zone_id": "zone_kochi",
        "sst": 28.307,
        "chlorophyll": 1.1833,
        "wind_speed": 0.5,
        "ph": 8.044,
        "turbidity": 8.46
      },
      {
        "timestamp": "2026-01-05T18:00:00",
        "zone_id": "zone_kochi",
        "sst": 27.949,
        "chlorophyll": 1.2524,
        "wind_speed": 1.75,
        "ph": 8.044,
        "turbidity": 10.42
      },
      {
        "timestamp": "2026-01-05T19:00:00",
        "zone_id": "zone_kochi",
        "sst": 28.427,
        "chlorophyll": 1.3877,
        "wind_speed": 1.52,
        "ph": 8.004,
        "turbidity": 11.39
      },
      {
        "timestamp": "2026-01-05T20:00:00",
        "zone_id": "zone_kochi",
        "sst": 28.295,
        "chlorophyll": 1.1362,
        "wind_speed": 2.41,
        "ph": 8.04,
        "turbidity": 9.75
      },
      {
        "timestamp": "2026-01-05T21:00:00",
        "zone_id": "zone_kochi",
        "sst": 28.67,
        "chlorophyll": 1.1531,
        "wind_speed": 0.5,
        "ph": 8.01,
        "turbidity": 9.01
      },
      {
        "timestamp": "2026-01-05T22:00:00",
        "zone_id": "zone_kochi",
        "sst": 28.916,
        "chlorophyll": 1.1912,
        "wind_speed": 1.89,
        "ph": 8.043,
        "turbidity": 8.23
      },
      {
        "timestamp": "2026-01-05T23:00:00",
        "zone_id": "zone_kochi",
        "sst": 29.05,
        "chlorophyll": 1.1226,
        "wind_speed": 4.02,
        "ph": 8.049,
        "turbidity": 9.71
      },
      {
        "timestamp": "2026-01-06T00:00:00",
        "zone_id": "zone_kochi",
        "sst": 29.21,
        "chlorophyll": 1.3405,
        "wind_speed": 3.14,
        "ph": 8.049,
        "turbidity": 9.81
      },
      {
        "timestamp": "2026-01-06T01:00:00",
        "zone_id": "zone_kochi",
        "sst": 29.268,
        "chlorophyll": 1.3413,
        "wind_speed": 3.37,
        "ph": 8.067,
        "turbidity": 10.08
      },
      {
        "timestamp": "2026-01-06T02:00:00",
        "zone_id": "zone_kochi",
        "sst": 29.229,
        "chlorophyll": 1.3502,
        "wind_speed": 5.64,
        "ph": 8.063,
        "turbidity": 8.57
      },
      {
        "timestamp": "2026-01-06T03:00:00",
        "zone_id": "zone_kochi",
        "sst": 29.689,
        "chlorophyll": 1.4716,
        "wind_speed": 3.11,
        "ph": 8.065,
        "turbidity": 9.65
      },
      {
        "timestamp": "2026-01-06T04:00:00",
        "zone_id": "zone_kochi",
        "sst": 30.0,
        "chlorophyll": 1.6712,
        "wind_speed": 2.33,
        "ph": 8.073,
        "turbidity": 10.63
      },
      {
        "timestamp": "2026-01-06T05:00:00",
        "zone_id": "zone_kochi",
        "sst": 30.253,
        "chlorophyll": 1.6242,
        "wind_speed": 4.54,
        "ph": 8.073,
        "turbidity": 11.15
      },
      {
        "timestamp": "2026-01-06T06:00:00",
        "zone_id": "zone_kochi",
        "sst": 29.889,
        "chlorophyll": 1.5466,
        "wind_speed": 3.36,
        "ph": 8.054,
        "turbidity": 8.89
      },
      {
        "timestamp": "2026-01-06T07:00:00",
        "zone_id": "zone_kochi",
        "sst": 30.053,
        "chlorophyll": 1.5515,
        "wind_speed": 3.13,
        "ph": 8.084,
        "turbidity": 10.76
      },
      {
        "timestamp": "2026-01-06T08:00:00",
        "zone_id": "zone_kochi",
        "sst": 29.685,
        "chlorophyll": 1.5866,
        "wind_speed": 5.17,
        "ph": 8.041,
        "turbidity": 10.79
      }
    ]
  },
  "/api/rootcause/zone_kochi": {
    "zone_id": "zone_kochi",
    "zone_name": "Kochi Coast",
    "analysis_window": "48 hours",
    "deviations": {
      "sst": -0.33,
      "chlorophyll": -0.135,
      "wind_speed": -1.16,
      "ph": -0.001,
      "turbidity": -2.2
    },
    "anomalous_signals": [],
    "root_causes": [],
    "primary_cause": {
      "cause": "No significant causal pattern detected",
      "mechanism": "Current deviations are within normal variability range",
      "confidence": 0.5
    },
    "total_causes_identified": 0
  },
  "/api/cascade?source_zone=zone_kochi": {
    "total_predictions": 7,
    "active_cascades": 0,
    "predictions": [
      {
        "source_zone_id": "zone_kochi",
        "source_zone_name": "Kochi Coast",
        "target_zone_id": "zone_goa",
        "target_zone_name": "Goa Coast",
        "cascade_probability": 0.77,
        "adjacency_strength": 0.65,
        "propagation_days_min": 3,
        "propagation_days_max": 7,
        "cascading_signals": [
          "sst",
          "chlorophyll",
          "wind_speed"
        ],
        "source_severity": "critical",
        "source_priority_score": 0.938,
        "cascade_in_progress": false,
        "mechanism": "Cross-basin atmospheric teleconnection",
        "recommended_action": "URGENT: Deploy monitoring buoys at Goa Coast. Issue pre-emptive advisory to local fisheries."
      },
      {
        "source_zone_id": "zone_kochi",
        "source_zone_name": "Kochi Coast",
        "target_zone_id": "zone_chennai",
        "target_zone_name": "Chennai Coast",
        "cascade_probability": 0.68,
        "adjacency_strength": 0.5,
        "propagation_days_min": 3,
        "propagation_days_max": 7,
        "cascading_signals": [
          "sst",
          "chlorophyll"
        ],
        "source_severity": "critical",
        "source_priority_score": 0.938,
        "cascade_in_progress": false,
        "mechanism": "Cross-basin atmospheric teleconnection",
        "recommended_action": "WATCH: Increase monitoring frequency at Chennai Coast. Notify regional coordinator."
      },
      {
        "source_zone_id": "zone_kochi",
        "source_zone_name": "Kochi Coast",
        "target_zone_id": "zone_mumbai",
        "target_zone_name": "Mumbai Coast",
        "cascade_probability": 0.65,
        "adjacency_strength": 0.45,
        "propagation_days_min": 3,
        "propagation_days_max": 7,
        "cascading_signals": [
          "sst",
          "chlorophyll"
        ],
        "source_severity": "critical",
        "source_priority_score": 0.938,
        "cascade_in_progress": false,
        "mechanism": "Cross-basin atmospheric teleconnection",
        "recommended_action": "WATCH: Increase monitoring frequency at Mumbai Coast. Notify regional coordinator."
      },
      {
        "source_zone_id": "zone_kochi",
        "source_zone_name": "Kochi Coast",
        "target_zone_id": "zone_kutch",
        "target_zone_name": "Gulf of Kutch",
        "cascade_probability": 0.56,
        "adjacency_strength": 0.3,
        "propagation_days_min": 7,
        "propagation_days_max": 14,
        "cascading_signals": [
          "sst",
          "chlorophyll"
        ],
        "source_severity": "critical",
        "source_priority_score": 0.938,
        "cascade_in_progress": false,
        "mechanism": "Cross-basin atmospheric teleconnection",
        "recommended_action": "WATCH: Increase monitoring frequency at Gulf of Kutch. Notify regional coordinator."
      },
      {
        "source_zone_id": "zone_kochi",
        "source_zone_name": "Kochi Coast",
        "target_zone_id": "zone_vizag",
        "target_zone_name": "Visakhapatnam Coast",
        "cascade_probability": 0.56,
        "adjacency_strength": 0.3,
        "propagation_days_min": 7,
        "propagation_days_max": 14,
        "cascading_signals": [
          "sst",
          "chlorophyll"
        ],
        "source_severity": "critical",
        "source_priority_score": 0.938,
        "cascade_in_progress": false,
        "mechanism": "Cross-basin atmospheric teleconnection",
        "recommended_action": "WATCH: Increase monitoring frequency at Visakhapatnam Coast. Notify regional coordinator."
      },
      {
        "source_zone_id": "zone_kochi",
        "source_zone_name": "Kochi Coast",
        "target_zone_id": "zone_andaman",
        "target_zone_name": "Andaman Islands",
        "cascade_probability": 0.5,
        "adjacency_strength": 0.2,
        "propagation_days_min": 7,
        "propagation_days_max": 14,
        "cascading_signals": [
          "sst",
          "chlorophyll"
        ],
        "source_severity": "critical",
        "source_priority_score": 0.938,
        "cascade_in_progress": false,
        "mechanism": "Cross-basin atmospheric teleconnection",
        "recommended_action": "WATCH: Increase monitoring frequency at Andaman Islands. Notify regional coordinator."
      },
      {
        "source_zone_id": "zone_kochi",
        "source_zone_name": "Kochi Coast",
        "target_zone_id": "zone_sundarbans",
        "target_zone_name": "Sundarbans Delta",
        "cascade_probability": 0.47,
        "adjacency_strength": 0.15,
        "propagation_days_min": 14,
        "propagation_days_max": 30,
        "cascading_signals": [
          "sst",
          "chlorophyll"
        ],
        "source_severity": "critical",
        "source_priority_score": 0.938,
        "cascade_in_progress": false,
        "mechanism": "Cross-basin atmospheric teleconnection",
        "recommended_action": "MONITOR: Track signals at Sundarbans Delta for early confirmation."
      }
    ]
  },
  "/api/impact/zone_kochi?severity=0.5&duration_days=7": {
    "zone_id": "zone_kochi",
    "zone_name": "Kochi Coast",
    "severity": 0.5,
    "duration_days": 7,
    "signals_analyzed": [
      "turbidity",
      "wind_speed",
      "ph",
      "sst"
    ],
    "economic_impact": {
      "total_impact_crore": 116.25,
      "fishing_impact_crore": 13.35,
      "shipping_impact_crore": 44.1,
      "tourism_impact_crore": 58.8,
      "currency": "INR",
      "unit": "crore (1 crore = 10 million)"
    },
    "social_impact": {
      "fishing_families_affected": 17000,
      "population_affected_lakh": 0.9,
      "key_industries_at_risk": [
        "Marine Fishing",
        "Seafood Processing",
        "Coir Industry",
        "Backwater Tourism"
      ],
      "protected_areas_at_risk": [
        "Vembanad-Kol Wetland (Ramsar Site)"
      ]
    },
    "vulnerability_index": 0.8,
    "impact_summary": "The moderate high turbidity and high wind event at Kochi Coast has an estimated economic impact of \u20b9116.25 crore, potentially affecting 17,000 fishing families. Immediate advisory recommended."
  },
  "/api/time-to-risk/zone_kochi": {
    "zone_id": "zone_kochi",
    "zone_name": "Kochi Coast",
    "analysis_window": "7 days of trend data",
    "projection_horizon": "7 days forward",
    "warnings": [
      {
        "signal": "sst",
        "current_value": 30.358,
        "baseline": 29.5,
        "current_deviation": 0.858,
        "trend": "increasing",
        "rate_per_hour": 0.01101,
        "rate_per_day": 0.264,
        "time_to_risk_levels": {
          "low": 12.9,
          "medium": 103.7
        },
        "human_readable": "SST increasing at 0.26/day \u2014 will reach LOW in ~13 hours (0.5 days)"
      }
    ],
    "summary": {
      "total_signals_analyzed": 5,
      "signals_trending_to_risk": 1,
      "already_at_risk": 0,
      "risk_within_48h": 1,
      "overall_urgency": "HIGH"
    }
  },
  "/api/memory/zone_kochi": {
    "zone_id": "zone_kochi",
    "zone_name": "Kochi Coast",
    "current_anomaly_signals": [
      "turbidity",
      "wind_speed",
      "ph",
      "sst"
    ],
    "current_severity": 5.66,
    "similar_events": [
      {
        "date": "2026-04-04",
        "days_ago": 1,
        "similarity_score": 0.876,
        "signals_involved": [
          "turbidity",
          "chlorophyll",
          "wind_speed",
          "sst",
          "ph"
        ],
        "avg_severity": 5.61,
        "num_anomalies": 92,
        "outcome": "Unknown",
        "signals_in_common": [
          "turbidity",
          "ph",
          "wind_speed",
          "sst"
        ]
      },
      {
        "date": "2026-04-03",
        "days_ago": 2,
        "similarity_score": 0.854,
        "signals_involved": [
          "turbidity",
          "wind_speed",
          "chlorophyll",
          "sst",
          "ph"
        ],
        "avg_severity": 6.03,
        "num_anomalies": 91,
        "outcome": "Unknown",
        "signals_in_common": [
          "turbidity",
          "ph",
          "wind_speed",
          "sst"
        ]
      },
      {
        "date": "2026-02-28",
        "days_ago": 36,
        "similarity_score": 0.793,
        "signals_involved": [
          "turbidity",
          "ph",
          "sst"
        ],
        "avg_severity": 4.85,
        "num_anomalies": 36,
        "outcome": "Unknown",
        "signals_in_common": [
          "turbidity",
          "ph",
          "sst"
        ]
      },
      {
        "date": "2026-03-06",
        "days_ago": 30,
        "similarity_score": 0.715,
        "signals_involved": [
          "turbidity",
          "wind_speed",
          "chlorophyll",
          "sst"
        ],
        "avg_severity": 5.03,
        "num_anomalies": 76,
        "outcome": "Unknown",
        "signals_in_common": [
          "turbidity",
          "wind_speed",
          "sst"
        ]
      },
      {
        "date": "2026-03-01",
        "days_ago": 35,
        "similarity_score": 0.643,
        "signals_involved": [
          "wind_speed",
          "ph",
          "chlorophyll",
          "turbidity"
        ],
        "avg_severity": 4.01,
        "num_anomalies": 61,
        "outcome": "Unknown",
        "signals_in_common": [
          "turbidity",
          "ph",
          "wind_speed"
        ]
      }
    ],
    "insight": "\u26a0\ufe0f Similar pattern detected: This matches an event from 1 days ago (similarity: 88%). Outcome then: Unknown. Common signals: turbidity, ph, wind_speed, sst."
  },
  "/api/zones/zone_chennai": {
    "id": "zone_chennai",
    "name": "Chennai Coast",
    "region": "Bay of Bengal",
    "lat": 13.0827,
    "lng": 80.2707,
    "description": "Cyclone-prone coast, industrial corridor, river discharge zone",
    "current_sensitivity": 1.0,
    "alert_count_24h": 7,
    "anomaly_score": 0.032
  },
  "/api/zones/zone_chennai/readings?limit=24": {
    "zone_id": "zone_chennai",
    "zone_name": "Chennai Coast",
    "total_readings": 2190,
    "readings": [
      {
        "timestamp": "2026-01-05T09:00:00",
        "zone_id": "zone_chennai",
        "sst": 29.006,
        "chlorophyll": 1.6743,
        "wind_speed": 4.75,
        "ph": 8.026,
        "turbidity": 15.15
      },
      {
        "timestamp": "2026-01-05T10:00:00",
        "zone_id": "zone_chennai",
        "sst": 28.946,
        "chlorophyll": 1.6713,
        "wind_speed": 4.93,
        "ph": 8.021,
        "turbidity": 13.94
      },
      {
        "timestamp": "2026-01-05T11:00:00",
        "zone_id": "zone_chennai",
        "sst": 29.316,
        "chlorophyll": 1.8773,
        "wind_speed": 5.28,
        "ph": 8.009,
        "turbidity": 14.96
      },
      {
        "timestamp": "2026-01-05T12:00:00",
        "zone_id": "zone_chennai",
        "sst": 28.529,
        "chlorophyll": 1.8138,
        "wind_speed": 4.48,
        "ph": 7.996,
        "turbidity": 14.13
      },
      {
        "timestamp": "2026-01-05T13:00:00",
        "zone_id": "zone_chennai",
        "sst": 28.041,
        "chlorophyll": 1.583,
        "wind_speed": 3.81,
        "ph": 7.994,
        "turbidity": 14.3
      },
      {
        "timestamp": "2026-01-05T14:00:00",
        "zone_id": "zone_chennai",
        "sst": 28.163,
        "chlorophyll": 1.5066,
        "wind_speed": 4.6,
        "ph": 8.002,
        "turbidity": 15.48
      },
      {
        "timestamp": "2026-01-05T15:00:00",
        "zone_id": "zone_chennai",
        "sst": 27.636,
        "chlorophyll": 1.4364,
        "wind_speed": 2.58,
        "ph": 8.002,
        "turbidity": 16.8
      },
      {
        "timestamp": "2026-01-05T16:00:00",
        "zone_id": "zone_chennai",
        "sst": 27.89,
        "chlorophyll": 1.2866,
        "wind_speed": 2.49,
        "ph": 7.97,
        "turbidity": 16.31
      },
      {
        "timestamp": "2026-01-05T17:00:00",
        "zone_id": "zone_chennai",
        "sst": 27.877,
        "chlorophyll": 1.5421,
        "wind_speed": 3.06,
        "ph": 7.958,
        "turbidity": 14.42
      },
      {
        "timestamp": "2026-01-05T18:00:00",
        "zone_id": "zone_chennai",
        "sst": 27.794,
        "chlorophyll": 1.2703,
        "wind_speed": 2.24,
        "ph": 7.99,
        "turbidity": 15.9
      },
      {
        "timestamp": "2026-01-05T19:00:00",
        "zone_id": "zone_chennai",
        "sst": 27.749,
        "chlorophyll": 1.6257,
        "wind_speed": 1.96,
        "ph": 7.982,
        "turbidity": 12.13
      },
      {
        "timestamp": "2026-01-05T20:00:00",
        "zone_id": "zone_chennai",
        "sst": 27.518,
        "chlorophyll": 1.6299,
        "wind_speed": 2.73,
        "ph": 8.003,
        "turbidity": 15.33
      },
      {
        "timestamp": "2026-01-05T21:00:00",
        "zone_id": "zone_chennai",
        "sst": 28.165,
        "chlorophyll": 1.3027,
        "wind_speed": 2.31,
        "ph": 7.952,
        "turbidity": 17.24
      },
      {
        "timestamp": "2026-01-05T22:00:00",
        "zone_id": "zone_chennai",
        "sst": 28.318,
        "chlorophyll": 1.562,
        "wind_speed": 5.45,
        "ph": 7.991,
        "turbidity": 13.16
      },
      {
        "timestamp": "2026-01-05T23:00:00",
        "zone_id": "zone_chennai",
        "sst": 28.164,
        "chlorophyll": 1.9138,
        "wind_speed": 3.84,
        "ph": 7.975,
        "turbidity": 16.41
      },
      {
        "timestamp": "2026-01-06T00:00:00",
        "zone_id": "zone_chennai",
        "sst": 28.643,
        "chlorophyll": 1.6021,
        "wind_speed": 5.87,
        "ph": 8.027,
        "turbidity": 14.79
      },
      {
        "timestamp": "2026-01-06T01:00:00",
        "zone_id": "zone_chennai",
        "sst": 28.943,
        "chlorophyll": 1.8375,
        "wind_speed": 3.61,
        "ph": 7.985,
        "turbidity": 15.68
      },
      {
        "timestamp": "2026-01-06T02:00:00",
        "zone_id": "zone_chennai",
        "sst": 29.228,
        "chlorophyll": 1.8769,
        "wind_speed": 4.57,
        "ph": 8.024,
        "turbidity": 16.71
      },
      {
        "timestamp": "2026-01-06T03:00:00",
        "zone_id": "zone_chennai",
        "sst": 29.048,
        "chlorophyll": 2.0584,
        "wind_speed": 4.38,
        "ph": 8.026,
        "turbidity": 14.37
      },
      {
        "timestamp": "2026-01-06T04:00:00",
        "zone_id": "zone_chennai",
        "sst": 29.735,
        "chlorophyll": 1.9331,
        "wind_speed": 4.01,
        "ph": 8.015,
        "turbidity": 16.3
      },
      {
        "timestamp": "2026-01-06T05:00:00",
        "zone_id": "zone_chennai",
        "sst": 29.382,
        "chlorophyll": 2.1932,
        "wind_speed": 3.42,
        "ph": 8.011,
        "turbidity": 14.76
      },
      {
        "timestamp": "2026-01-06T06:00:00",
        "zone_id": "zone_chennai",
        "sst": 29.446,
        "chlorophyll": 1.8037,
        "wind_speed": 5.21,
        "ph": 8.025,
        "turbidity": 17.83
      },
      {
        "timestamp": "2026-01-06T07:00:00",
        "zone_id": "zone_chennai",
        "sst": 29.65,
        "chlorophyll": 1.962,
        "wind_speed": 6.04,
        "ph": 8.008,
        "turbidity": 14.32
      },
      {
        "timestamp": "2026-01-06T08:00:00",
        "zone_id": "zone_chennai",
        "sst": 29.166,
        "chlorophyll": 1.9247,
        "wind_speed": 5.68,
        "ph": 8.014,
        "turbidity": 15.38
      }
    ]
  },
  "/api/rootcause/zone_chennai": {
    "zone_id": "zone_chennai",
    "zone_name": "Chennai Coast",
    "analysis_window": "48 hours",
    "deviations": {
      "sst": -0.368,
      "chlorophyll": -0.118,
      "wind_speed": -1.091,
      "ph": 0.004,
      "turbidity": -2.634
    },
    "anomalous_signals": [],
    "root_causes": [],
    "primary_cause": {
      "cause": "No significant causal pattern detected",
      "mechanism": "Current deviations are within normal variability range",
      "confidence": 0.5
    },
    "total_causes_identified": 0
  },
  "/api/cascade?source_zone=zone_chennai": {
    "total_predictions": 0,
    "active_cascades": 0,
    "predictions": []
  },
  "/api/impact/zone_chennai?severity=0.5&duration_days=7": {
    "zone_id": "zone_chennai",
    "zone_name": "Chennai Coast",
    "severity": 0.5,
    "duration_days": 7,
    "signals_analyzed": [
      "chlorophyll",
      "ph",
      "sst"
    ],
    "economic_impact": {
      "total_impact_crore": 63.91,
      "fishing_impact_crore": 5.16,
      "shipping_impact_crore": 20.95,
      "tourism_impact_crore": 37.8,
      "currency": "INR",
      "unit": "crore (1 crore = 10 million)"
    },
    "social_impact": {
      "fishing_families_affected": 12375,
      "population_affected_lakh": 1.89,
      "key_industries_at_risk": [
        "Automobile Export",
        "Fishing",
        "Desalination Plants"
      ],
      "protected_areas_at_risk": [
        "Pulicat Lake Bird Sanctuary"
      ]
    },
    "vulnerability_index": 0.9,
    "impact_summary": "The moderate algal bloom and acidification event at Chennai Coast has an estimated economic impact of \u20b963.91 crore, potentially affecting 12,375 fishing families. Immediate advisory recommended."
  },
  "/api/time-to-risk/zone_chennai": {
    "zone_id": "zone_chennai",
    "zone_name": "Chennai Coast",
    "analysis_window": "7 days of trend data",
    "projection_horizon": "7 days forward",
    "warnings": [
      {
        "signal": "sst",
        "current_value": 29.978,
        "baseline": 29.0,
        "current_deviation": 0.978,
        "trend": "increasing",
        "rate_per_hour": 0.01099,
        "rate_per_day": 0.264,
        "time_to_risk_levels": {
          "low": 2.0,
          "medium": 93.0
        },
        "human_readable": "SST increasing at 0.26/day \u2014 will reach LOW in ~2 hours (0.1 days)"
      }
    ],
    "summary": {
      "total_signals_analyzed": 5,
      "signals_trending_to_risk": 1,
      "already_at_risk": 0,
      "risk_within_48h": 1,
      "overall_urgency": "HIGH"
    }
  },
  "/api/memory/zone_chennai": {
    "zone_id": "zone_chennai",
    "zone_name": "Chennai Coast",
    "current_anomaly_signals": [
      "chlorophyll",
      "ph",
      "sst"
    ],
    "current_severity": 3.74,
    "similar_events": [
      {
        "date": "2026-03-06",
        "days_ago": 30,
        "similarity_score": 0.948,
        "signals_involved": [
          "ph",
          "sst",
          "chlorophyll"
        ],
        "avg_severity": 3.25,
        "num_anomalies": 25,
        "outcome": "Unknown",
        "signals_in_common": [
          "chlorophyll",
          "ph",
          "sst"
        ]
      },
      {
        "date": "2026-04-04",
        "days_ago": 1,
        "similarity_score": 0.72,
        "signals_involved": [
          "turbidity",
          "wind_speed",
          "chlorophyll",
          "sst",
          "ph"
        ],
        "avg_severity": 4.11,
        "num_anomalies": 91,
        "outcome": "Unknown",
        "signals_in_common": [
          "ph",
          "chlorophyll",
          "sst"
        ]
      },
      {
        "date": "2026-03-07",
        "days_ago": 29,
        "similarity_score": 0.632,
        "signals_involved": [
          "turbidity",
          "wind_speed",
          "chlorophyll",
          "sst"
        ],
        "avg_severity": 3.81,
        "num_anomalies": 51,
        "outcome": "Unknown",
        "signals_in_common": [
          "chlorophyll",
          "sst"
        ]
      },
      {
        "date": "2026-04-02",
        "days_ago": 3,
        "similarity_score": 0.617,
        "signals_involved": [
          "ph",
          "wind_speed",
          "sst"
        ],
        "avg_severity": 4.51,
        "num_anomalies": 8,
        "outcome": "Unknown",
        "signals_in_common": [
          "ph",
          "sst"
        ]
      },
      {
        "date": "2026-03-09",
        "days_ago": 27,
        "similarity_score": 0.605,
        "signals_involved": [
          "chlorophyll",
          "ph",
          "wind_speed",
          "sst"
        ],
        "avg_severity": 6.02,
        "num_anomalies": 92,
        "outcome": "Unknown",
        "signals_in_common": [
          "ph",
          "chlorophyll",
          "sst"
        ]
      }
    ],
    "insight": "\u26a0\ufe0f Similar pattern detected: This matches an event from 30 days ago (similarity: 95%). Outcome then: Unknown. Common signals: chlorophyll, ph, sst."
  },
  "/api/zones/zone_vizag": {
    "id": "zone_vizag",
    "name": "Visakhapatnam Coast",
    "region": "Bay of Bengal",
    "lat": 17.6868,
    "lng": 83.2185,
    "description": "Naval base coast, upwelling zone, cyclone corridor",
    "current_sensitivity": 1.0,
    "alert_count_24h": 22,
    "anomaly_score": 0.026
  },
  "/api/zones/zone_vizag/readings?limit=24": {
    "zone_id": "zone_vizag",
    "zone_name": "Visakhapatnam Coast",
    "total_readings": 2190,
    "readings": [
      {
        "timestamp": "2026-01-05T09:00:00",
        "zone_id": "zone_vizag",
        "sst": 28.154,
        "chlorophyll": 1.1153,
        "wind_speed": 5.95,
        "ph": 8.1,
        "turbidity": 9.54
      },
      {
        "timestamp": "2026-01-05T10:00:00",
        "zone_id": "zone_vizag",
        "sst": 28.036,
        "chlorophyll": 1.0153,
        "wind_speed": 5.13,
        "ph": 8.104,
        "turbidity": 7.99
      },
      {
        "timestamp": "2026-01-05T11:00:00",
        "zone_id": "zone_vizag",
        "sst": 27.679,
        "chlorophyll": 0.9402,
        "wind_speed": 4.89,
        "ph": 8.092,
        "turbidity": 9.79
      },
      {
        "timestamp": "2026-01-05T12:00:00",
        "zone_id": "zone_vizag",
        "sst": 27.683,
        "chlorophyll": 0.9192,
        "wind_speed": 4.96,
        "ph": 8.095,
        "turbidity": 7.63
      },
      {
        "timestamp": "2026-01-05T13:00:00",
        "zone_id": "zone_vizag",
        "sst": 27.044,
        "chlorophyll": 0.8365,
        "wind_speed": 5.17,
        "ph": 8.071,
        "turbidity": 7.81
      },
      {
        "timestamp": "2026-01-05T14:00:00",
        "zone_id": "zone_vizag",
        "sst": 27.118,
        "chlorophyll": 0.8388,
        "wind_speed": 5.19,
        "ph": 8.123,
        "turbidity": 10.47
      },
      {
        "timestamp": "2026-01-05T15:00:00",
        "zone_id": "zone_vizag",
        "sst": 26.905,
        "chlorophyll": 0.8465,
        "wind_speed": 5.68,
        "ph": 8.086,
        "turbidity": 8.38
      },
      {
        "timestamp": "2026-01-05T16:00:00",
        "zone_id": "zone_vizag",
        "sst": 26.892,
        "chlorophyll": 0.8051,
        "wind_speed": 4.44,
        "ph": 8.08,
        "turbidity": 8.13
      },
      {
        "timestamp": "2026-01-05T17:00:00",
        "zone_id": "zone_vizag",
        "sst": 26.922,
        "chlorophyll": 0.7811,
        "wind_speed": 2.05,
        "ph": 8.058,
        "turbidity": 7.88
      },
      {
        "timestamp": "2026-01-05T18:00:00",
        "zone_id": "zone_vizag",
        "sst": 26.963,
        "chlorophyll": 0.7602,
        "wind_speed": 3.17,
        "ph": 8.103,
        "turbidity": 8.27
      },
      {
        "timestamp": "2026-01-05T19:00:00",
        "zone_id": "zone_vizag",
        "sst": 26.952,
        "chlorophyll": 0.8054,
        "wind_speed": 5.42,
        "ph": 8.062,
        "turbidity": 7.91
      },
      {
        "timestamp": "2026-01-05T20:00:00",
        "zone_id": "zone_vizag",
        "sst": 26.636,
        "chlorophyll": 0.615,
        "wind_speed": 3.85,
        "ph": 8.057,
        "turbidity": 6.96
      },
      {
        "timestamp": "2026-01-05T21:00:00",
        "zone_id": "zone_vizag",
        "sst": 27.033,
        "chlorophyll": 0.9173,
        "wind_speed": 3.98,
        "ph": 8.096,
        "turbidity": 8.3
      },
      {
        "timestamp": "2026-01-05T22:00:00",
        "zone_id": "zone_vizag",
        "sst": 27.135,
        "chlorophyll": 0.7182,
        "wind_speed": 3.85,
        "ph": 8.102,
        "turbidity": 11.27
      },
      {
        "timestamp": "2026-01-05T23:00:00",
        "zone_id": "zone_vizag",
        "sst": 27.555,
        "chlorophyll": 0.8261,
        "wind_speed": 3.49,
        "ph": 8.069,
        "turbidity": 8.89
      },
      {
        "timestamp": "2026-01-06T00:00:00",
        "zone_id": "zone_vizag",
        "sst": 27.31,
        "chlorophyll": 0.9313,
        "wind_speed": 4.96,
        "ph": 8.115,
        "turbidity": 7.64
      },
      {
        "timestamp": "2026-01-06T01:00:00",
        "zone_id": "zone_vizag",
        "sst": 28.206,
        "chlorophyll": 1.089,
        "wind_speed": 4.77,
        "ph": 8.095,
        "turbidity": 8.65
      },
      {
        "timestamp": "2026-01-06T02:00:00",
        "zone_id": "zone_vizag",
        "sst": 28.43,
        "chlorophyll": 1.0008,
        "wind_speed": 6.51,
        "ph": 8.098,
        "turbidity": 10.29
      },
      {
        "timestamp": "2026-01-06T03:00:00",
        "zone_id": "zone_vizag",
        "sst": 28.37,
        "chlorophyll": 1.1727,
        "wind_speed": 5.52,
        "ph": 8.078,
        "turbidity": 8.02
      },
      {
        "timestamp": "2026-01-06T04:00:00",
        "zone_id": "zone_vizag",
        "sst": 28.621,
        "chlorophyll": 1.0463,
        "wind_speed": 5.89,
        "ph": 8.134,
        "turbidity": 8.08
      },
      {
        "timestamp": "2026-01-06T05:00:00",
        "zone_id": "zone_vizag",
        "sst": 28.565,
        "chlorophyll": 1.0891,
        "wind_speed": 7.54,
        "ph": 8.153,
        "turbidity": 8.65
      },
      {
        "timestamp": "2026-01-06T06:00:00",
        "zone_id": "zone_vizag",
        "sst": 28.567,
        "chlorophyll": 1.0616,
        "wind_speed": 5.46,
        "ph": 8.116,
        "turbidity": 8.76
      },
      {
        "timestamp": "2026-01-06T07:00:00",
        "zone_id": "zone_vizag",
        "sst": 28.19,
        "chlorophyll": 0.9725,
        "wind_speed": 5.66,
        "ph": 8.147,
        "turbidity": 7.41
      },
      {
        "timestamp": "2026-01-06T08:00:00",
        "zone_id": "zone_vizag",
        "sst": 28.062,
        "chlorophyll": 0.9227,
        "wind_speed": 6.73,
        "ph": 8.126,
        "turbidity": 8.99
      }
    ]
  },
  "/api/rootcause/zone_vizag": {
    "zone_id": "zone_vizag",
    "zone_name": "Visakhapatnam Coast",
    "analysis_window": "48 hours",
    "deviations": {
      "sst": -0.342,
      "chlorophyll": -0.064,
      "wind_speed": -0.849,
      "ph": 0.001,
      "turbidity": -1.487
    },
    "anomalous_signals": [],
    "root_causes": [],
    "primary_cause": {
      "cause": "No significant causal pattern detected",
      "mechanism": "Current deviations are within normal variability range",
      "confidence": 0.5
    },
    "total_causes_identified": 0
  },
  "/api/cascade?source_zone=zone_vizag": {
    "total_predictions": 6,
    "active_cascades": 0,
    "predictions": [
      {
        "source_zone_id": "zone_vizag",
        "source_zone_name": "Visakhapatnam Coast",
        "target_zone_id": "zone_chennai",
        "target_zone_name": "Chennai Coast",
        "cascade_probability": 0.83,
        "adjacency_strength": 0.75,
        "propagation_days_min": 1,
        "propagation_days_max": 3,
        "cascading_signals": [
          "wind_speed",
          "chlorophyll",
          "sst"
        ],
        "source_severity": "critical",
        "source_priority_score": 0.91,
        "cascade_in_progress": false,
        "mechanism": "East Indian Coastal Current (southward, winter)",
        "recommended_action": "URGENT: Deploy monitoring buoys at Chennai Coast. Issue pre-emptive advisory to local fisheries."
      },
      {
        "source_zone_id": "zone_vizag",
        "source_zone_name": "Visakhapatnam Coast",
        "target_zone_id": "zone_sundarbans",
        "target_zone_name": "Sundarbans Delta",
        "cascade_probability": 0.8,
        "adjacency_strength": 0.7,
        "propagation_days_min": 1,
        "propagation_days_max": 3,
        "cascading_signals": [
          "wind_speed",
          "chlorophyll",
          "sst"
        ],
        "source_severity": "critical",
        "source_priority_score": 0.91,
        "cascade_in_progress": false,
        "mechanism": "Bay of Bengal coastal circulation",
        "recommended_action": "URGENT: Deploy monitoring buoys at Sundarbans Delta. Issue pre-emptive advisory to local fisheries."
      },
      {
        "source_zone_id": "zone_vizag",
        "source_zone_name": "Visakhapatnam Coast",
        "target_zone_id": "zone_andaman",
        "target_zone_name": "Andaman Islands",
        "cascade_probability": 0.62,
        "adjacency_strength": 0.4,
        "propagation_days_min": 3,
        "propagation_days_max": 7,
        "cascading_signals": [
          "chlorophyll",
          "sst"
        ],
        "source_severity": "critical",
        "source_priority_score": 0.91,
        "cascade_in_progress": false,
        "mechanism": "Cross-basin atmospheric teleconnection",
        "recommended_action": "WATCH: Increase monitoring frequency at Andaman Islands. Notify regional coordinator."
      },
      {
        "source_zone_id": "zone_vizag",
        "source_zone_name": "Visakhapatnam Coast",
        "target_zone_id": "zone_kochi",
        "target_zone_name": "Kochi Coast",
        "cascade_probability": 0.56,
        "adjacency_strength": 0.3,
        "propagation_days_min": 7,
        "propagation_days_max": 14,
        "cascading_signals": [
          "chlorophyll",
          "sst"
        ],
        "source_severity": "critical",
        "source_priority_score": 0.91,
        "cascade_in_progress": false,
        "mechanism": "Cross-basin atmospheric teleconnection",
        "recommended_action": "WATCH: Increase monitoring frequency at Kochi Coast. Notify regional coordinator."
      },
      {
        "source_zone_id": "zone_vizag",
        "source_zone_name": "Visakhapatnam Coast",
        "target_zone_id": "zone_mumbai",
        "target_zone_name": "Mumbai Coast",
        "cascade_probability": 0.47,
        "adjacency_strength": 0.15,
        "propagation_days_min": 14,
        "propagation_days_max": 30,
        "cascading_signals": [
          "chlorophyll",
          "sst"
        ],
        "source_severity": "critical",
        "source_priority_score": 0.91,
        "cascade_in_progress": false,
        "mechanism": "Cross-basin atmospheric teleconnection",
        "recommended_action": "MONITOR: Track signals at Mumbai Coast for early confirmation."
      },
      {
        "source_zone_id": "zone_vizag",
        "source_zone_name": "Visakhapatnam Coast",
        "target_zone_id": "zone_goa",
        "target_zone_name": "Goa Coast",
        "cascade_probability": 0.47,
        "adjacency_strength": 0.15,
        "propagation_days_min": 14,
        "propagation_days_max": 30,
        "cascading_signals": [
          "chlorophyll",
          "sst"
        ],
        "source_severity": "critical",
        "source_priority_score": 0.91,
        "cascade_in_progress": false,
        "mechanism": "Cross-basin atmospheric teleconnection",
        "recommended_action": "MONITOR: Track signals at Goa Coast for early confirmation."
      }
    ]
  },
  "/api/impact/zone_vizag?severity=0.5&duration_days=7": {
    "zone_id": "zone_vizag",
    "zone_name": "Visakhapatnam Coast",
    "severity": 0.5,
    "duration_days": 7,
    "signals_analyzed": [
      "turbidity",
      "ph",
      "chlorophyll",
      "sst"
    ],
    "economic_impact": {
      "total_impact_crore": 57.24,
      "fishing_impact_crore": 3.69,
      "shipping_impact_crore": 20.08,
      "tourism_impact_crore": 33.47,
      "currency": "INR",
      "unit": "crore (1 crore = 10 million)"
    },
    "social_impact": {
      "fishing_families_affected": 6562,
      "population_affected_lakh": 1.01,
      "key_industries_at_risk": [
        "Naval Base",
        "Steel Plant",
        "Fishing",
        "Pharma"
      ],
      "protected_areas_at_risk": []
    },
    "vulnerability_index": 0.75,
    "impact_summary": "The moderate high turbidity and acidification event at Visakhapatnam Coast has an estimated economic impact of \u20b957.24 crore, potentially affecting 6,562 fishing families. Immediate advisory recommended."
  },
  "/api/time-to-risk/zone_vizag": {
    "zone_id": "zone_vizag",
    "zone_name": "Visakhapatnam Coast",
    "analysis_window": "7 days of trend data",
    "projection_horizon": "7 days forward",
    "warnings": [
      {
        "signal": "sst",
        "current_value": 28.486,
        "baseline": 28.0,
        "current_deviation": 0.486,
        "trend": "increasing",
        "rate_per_hour": 0.01067,
        "rate_per_day": 0.256,
        "time_to_risk_levels": {
          "low": 48.2,
          "medium": 141.9
        },
        "human_readable": "SST increasing at 0.26/day \u2014 will reach LOW in ~48 hours (2.0 days)"
      }
    ],
    "summary": {
      "total_signals_analyzed": 5,
      "signals_trending_to_risk": 1,
      "already_at_risk": 0,
      "risk_within_48h": 0,
      "overall_urgency": "MODERATE"
    }
  },
  "/api/memory/zone_vizag": {
    "zone_id": "zone_vizag",
    "zone_name": "Visakhapatnam Coast",
    "current_anomaly_signals": [
      "turbidity",
      "ph",
      "chlorophyll",
      "sst"
    ],
    "current_severity": 2.81,
    "similar_events": [
      {
        "date": "2026-02-28",
        "days_ago": 36,
        "similarity_score": 0.815,
        "signals_involved": [
          "turbidity",
          "chlorophyll",
          "wind_speed",
          "sst",
          "ph"
        ],
        "avg_severity": 3.27,
        "num_anomalies": 61,
        "outcome": "Unknown",
        "signals_in_common": [
          "turbidity",
          "chlorophyll",
          "ph",
          "sst"
        ]
      },
      {
        "date": "2026-01-26",
        "days_ago": 69,
        "similarity_score": 0.795,
        "signals_involved": [
          "turbidity",
          "wind_speed",
          "chlorophyll",
          "sst",
          "ph"
        ],
        "avg_severity": 2.21,
        "num_anomalies": 18,
        "outcome": "Unknown",
        "signals_in_common": [
          "turbidity",
          "chlorophyll",
          "ph",
          "sst"
        ]
      },
      {
        "date": "2026-01-18",
        "days_ago": 77,
        "similarity_score": 0.693,
        "signals_involved": [
          "turbidity",
          "sst"
        ],
        "avg_severity": 2.86,
        "num_anomalies": 6,
        "outcome": "Unknown",
        "signals_in_common": [
          "turbidity",
          "sst"
        ]
      },
      {
        "date": "2026-03-25",
        "days_ago": 11,
        "similarity_score": 0.691,
        "signals_involved": [
          "turbidity",
          "sst"
        ],
        "avg_severity": 2.88,
        "num_anomalies": 2,
        "outcome": "Unknown",
        "signals_in_common": [
          "turbidity",
          "sst"
        ]
      },
      {
        "date": "2026-04-02",
        "days_ago": 3,
        "similarity_score": 0.657,
        "signals_involved": [
          "turbidity",
          "chlorophyll"
        ],
        "avg_severity": 2.51,
        "num_anomalies": 2,
        "outcome": "Unknown",
        "signals_in_common": [
          "turbidity",
          "chlorophyll"
        ]
      }
    ],
    "insight": "\u26a0\ufe0f Similar pattern detected: This matches an event from 36 days ago (similarity: 82%). Outcome then: Unknown. Common signals: turbidity, chlorophyll, ph, sst."
  },
  "/api/zones/zone_sundarbans": {
    "id": "zone_sundarbans",
    "name": "Sundarbans Delta",
    "region": "Bay of Bengal",
    "lat": 21.9497,
    "lng": 88.8967,
    "description": "Largest mangrove forest, high sediment load, biodiversity hotspot",
    "current_sensitivity": 0.5003,
    "alert_count_24h": 0,
    "anomaly_score": 0.029
  },
  "/api/zones/zone_sundarbans/readings?limit=24": {
    "zone_id": "zone_sundarbans",
    "zone_name": "Sundarbans Delta",
    "total_readings": 2190,
    "readings": [
      {
        "timestamp": "2026-01-05T09:00:00",
        "zone_id": "zone_sundarbans",
        "sst": 27.367,
        "chlorophyll": 0.9704,
        "wind_speed": 3.82,
        "ph": 7.934,
        "turbidity": 34.46
      },
      {
        "timestamp": "2026-01-05T10:00:00",
        "zone_id": "zone_sundarbans",
        "sst": 27.41,
        "chlorophyll": 2.5775,
        "wind_speed": 3.21,
        "ph": 7.887,
        "turbidity": 31.35
      },
      {
        "timestamp": "2026-01-05T11:00:00",
        "zone_id": "zone_sundarbans",
        "sst": 27.405,
        "chlorophyll": 2.901,
        "wind_speed": 4.28,
        "ph": 7.894,
        "turbidity": 36.6
      },
      {
        "timestamp": "2026-01-05T12:00:00",
        "zone_id": "zone_sundarbans",
        "sst": 26.709,
        "chlorophyll": 0.0773,
        "wind_speed": 4.05,
        "ph": 7.919,
        "turbidity": 19.06
      },
      {
        "timestamp": "2026-01-05T13:00:00",
        "zone_id": "zone_sundarbans",
        "sst": 26.727,
        "chlorophyll": 1.162,
        "wind_speed": 2.29,
        "ph": 7.922,
        "turbidity": 32.78
      },
      {
        "timestamp": "2026-01-05T14:00:00",
        "zone_id": "zone_sundarbans",
        "sst": 26.933,
        "chlorophyll": 0.2314,
        "wind_speed": 3.44,
        "ph": 7.881,
        "turbidity": 27.1
      },
      {
        "timestamp": "2026-01-05T15:00:00",
        "zone_id": "zone_sundarbans",
        "sst": 26.563,
        "chlorophyll": 0.05,
        "wind_speed": 3.15,
        "ph": 7.888,
        "turbidity": 33.21
      },
      {
        "timestamp": "2026-01-05T16:00:00",
        "zone_id": "zone_sundarbans",
        "sst": 26.196,
        "chlorophyll": 2.7417,
        "wind_speed": 2.4,
        "ph": 7.871,
        "turbidity": 24.26
      },
      {
        "timestamp": "2026-01-05T17:00:00",
        "zone_id": "zone_sundarbans",
        "sst": 26.053,
        "chlorophyll": 3.2354,
        "wind_speed": 2.62,
        "ph": 7.881,
        "turbidity": 25.27
      },
      {
        "timestamp": "2026-01-05T18:00:00",
        "zone_id": "zone_sundarbans",
        "sst": 26.136,
        "chlorophyll": 2.0493,
        "wind_speed": 3.26,
        "ph": 7.887,
        "turbidity": 27.24
      },
      {
        "timestamp": "2026-01-05T19:00:00",
        "zone_id": "zone_sundarbans",
        "sst": 26.143,
        "chlorophyll": 1.2225,
        "wind_speed": 1.97,
        "ph": 7.891,
        "turbidity": 29.84
      },
      {
        "timestamp": "2026-01-05T20:00:00",
        "zone_id": "zone_sundarbans",
        "sst": 26.407,
        "chlorophyll": 1.5714,
        "wind_speed": 1.68,
        "ph": 7.892,
        "turbidity": 29.62
      },
      {
        "timestamp": "2026-01-05T21:00:00",
        "zone_id": "zone_sundarbans",
        "sst": 26.546,
        "chlorophyll": 4.361,
        "wind_speed": 1.37,
        "ph": 7.902,
        "turbidity": 27.96
      },
      {
        "timestamp": "2026-01-05T22:00:00",
        "zone_id": "zone_sundarbans",
        "sst": 26.663,
        "chlorophyll": 3.9485,
        "wind_speed": 4.35,
        "ph": 7.859,
        "turbidity": 29.83
      },
      {
        "timestamp": "2026-01-05T23:00:00",
        "zone_id": "zone_sundarbans",
        "sst": 26.989,
        "chlorophyll": 0.05,
        "wind_speed": 2.31,
        "ph": 7.914,
        "turbidity": 32.22
      },
      {
        "timestamp": "2026-01-06T00:00:00",
        "zone_id": "zone_sundarbans",
        "sst": 26.643,
        "chlorophyll": 3.2065,
        "wind_speed": 3.92,
        "ph": 7.913,
        "turbidity": 31.96
      },
      {
        "timestamp": "2026-01-06T01:00:00",
        "zone_id": "zone_sundarbans",
        "sst": 27.209,
        "chlorophyll": 1.9499,
        "wind_speed": 2.98,
        "ph": 7.911,
        "turbidity": 23.15
      },
      {
        "timestamp": "2026-01-06T02:00:00",
        "zone_id": "zone_sundarbans",
        "sst": 27.739,
        "chlorophyll": 3.4415,
        "wind_speed": 2.54,
        "ph": 7.909,
        "turbidity": 27.93
      },
      {
        "timestamp": "2026-01-06T03:00:00",
        "zone_id": "zone_sundarbans",
        "sst": 27.528,
        "chlorophyll": 1.1404,
        "wind_speed": 2.86,
        "ph": 7.943,
        "turbidity": 33.41
      },
      {
        "timestamp": "2026-01-06T04:00:00",
        "zone_id": "zone_sundarbans",
        "sst": 27.935,
        "chlorophyll": 4.373,
        "wind_speed": 4.53,
        "ph": 7.913,
        "turbidity": 34.88
      },
      {
        "timestamp": "2026-01-06T05:00:00",
        "zone_id": "zone_sundarbans",
        "sst": 27.715,
        "chlorophyll": 1.6219,
        "wind_speed": 4.46,
        "ph": 7.933,
        "turbidity": 33.93
      },
      {
        "timestamp": "2026-01-06T06:00:00",
        "zone_id": "zone_sundarbans",
        "sst": 27.876,
        "chlorophyll": 4.7386,
        "wind_speed": 4.4,
        "ph": 7.927,
        "turbidity": 27.11
      },
      {
        "timestamp": "2026-01-06T07:00:00",
        "zone_id": "zone_sundarbans",
        "sst": 27.763,
        "chlorophyll": 3.1594,
        "wind_speed": 4.67,
        "ph": 7.896,
        "turbidity": 33.66
      },
      {
        "timestamp": "2026-01-06T08:00:00",
        "zone_id": "zone_sundarbans",
        "sst": 27.955,
        "chlorophyll": 3.4171,
        "wind_speed": 5.23,
        "ph": 7.902,
        "turbidity": 29.62
      }
    ]
  },
  "/api/rootcause/zone_sundarbans": {
    "zone_id": "zone_sundarbans",
    "zone_name": "Sundarbans Delta",
    "analysis_window": "48 hours",
    "deviations": {
      "sst": -0.423,
      "chlorophyll": -0.497,
      "wind_speed": -1.138,
      "ph": 0.001,
      "turbidity": -4.657
    },
    "anomalous_signals": [],
    "root_causes": [],
    "primary_cause": {
      "cause": "No significant causal pattern detected",
      "mechanism": "Current deviations are within normal variability range",
      "confidence": 0.5
    },
    "total_causes_identified": 0
  },
  "/api/cascade?source_zone=zone_sundarbans": {
    "total_predictions": 0,
    "active_cascades": 0,
    "predictions": []
  },
  "/api/impact/zone_sundarbans?severity=0.5&duration_days=7": {
    "zone_id": "zone_sundarbans",
    "zone_name": "Sundarbans Delta",
    "severity": 0.5,
    "duration_days": 7,
    "signals_analyzed": [
      "turbidity",
      "wind_speed",
      "chlorophyll",
      "sst"
    ],
    "economic_impact": {
      "total_impact_crore": 43.15,
      "fishing_impact_crore": 10.07,
      "shipping_impact_crore": 7.81,
      "tourism_impact_crore": 25.27,
      "currency": "INR",
      "unit": "crore (1 crore = 10 million)"
    },
    "social_impact": {
      "fishing_families_affected": 28500,
      "population_affected_lakh": 3.21,
      "key_industries_at_risk": [
        "Mangrove Honey",
        "Fishing",
        "Crab Farming",
        "Eco-Tourism"
      ],
      "protected_areas_at_risk": [
        "Sundarbans National Park (UNESCO)",
        "Sundarbans Tiger Reserve"
      ]
    },
    "vulnerability_index": 0.95,
    "impact_summary": "The moderate high turbidity and high wind event at Sundarbans Delta has an estimated economic impact of \u20b943.15 crore, potentially affecting 28,500 fishing families. Immediate advisory recommended."
  },
  "/api/time-to-risk/zone_sundarbans": {
    "zone_id": "zone_sundarbans",
    "zone_name": "Sundarbans Delta",
    "analysis_window": "7 days of trend data",
    "projection_horizon": "7 days forward",
    "warnings": [
      {
        "signal": "chlorophyll",
        "current_value": 2.112,
        "baseline": 3.5,
        "current_deviation": -1.388,
        "trend": "decreasing",
        "rate_per_hour": -0.01153,
        "rate_per_day": -0.277,
        "time_to_risk_levels": {
          "low": 0,
          "medium": 9.7,
          "high": 139.8
        },
        "human_readable": "CHLOROPHYLL decreasing at 0.28/day \u2014 will reach MEDIUM in ~10 hours (0.4 days)"
      },
      {
        "signal": "sst",
        "current_value": 28.173,
        "baseline": 27.5,
        "current_deviation": 0.673,
        "trend": "increasing",
        "rate_per_hour": 0.00789,
        "rate_per_day": 0.189,
        "time_to_risk_levels": {
          "low": 41.4
        },
        "human_readable": "SST increasing at 0.19/day \u2014 will reach LOW in ~41 hours (1.7 days)"
      },
      {
        "signal": "turbidity",
        "current_value": 33.09,
        "baseline": 35.0,
        "current_deviation": -1.91,
        "trend": "increasing",
        "rate_per_hour": 0.03874,
        "rate_per_day": 0.93,
        "time_to_risk_levels": {
          "low": 79.8
        },
        "human_readable": "TURBIDITY increasing at 0.93/day \u2014 will reach LOW in ~80 hours (3.3 days)"
      }
    ],
    "summary": {
      "total_signals_analyzed": 5,
      "signals_trending_to_risk": 3,
      "already_at_risk": 0,
      "risk_within_48h": 2,
      "overall_urgency": "HIGH"
    }
  },
  "/api/memory/zone_sundarbans": {
    "zone_id": "zone_sundarbans",
    "zone_name": "Sundarbans Delta",
    "current_anomaly_signals": [
      "turbidity",
      "wind_speed",
      "chlorophyll",
      "sst"
    ],
    "current_severity": 2.19,
    "similar_events": [
      {
        "date": "2026-04-01",
        "days_ago": 4,
        "similarity_score": 0.749,
        "signals_involved": [
          "turbidity",
          "ph",
          "wind_speed",
          "chlorophyll"
        ],
        "avg_severity": 2.25,
        "num_anomalies": 13,
        "outcome": "Unknown",
        "signals_in_common": [
          "turbidity",
          "chlorophyll",
          "wind_speed"
        ]
      },
      {
        "date": "2026-01-15",
        "days_ago": 80,
        "similarity_score": 0.714,
        "signals_involved": [
          "wind_speed",
          "chlorophyll",
          "sst"
        ],
        "avg_severity": 2.93,
        "num_anomalies": 10,
        "outcome": "Unknown",
        "signals_in_common": [
          "chlorophyll",
          "wind_speed",
          "sst"
        ]
      },
      {
        "date": "2026-03-17",
        "days_ago": 19,
        "similarity_score": 0.699,
        "signals_involved": [
          "turbidity",
          "chlorophyll",
          "sst"
        ],
        "avg_severity": 3.01,
        "num_anomalies": 8,
        "outcome": "Unknown",
        "signals_in_common": [
          "turbidity",
          "chlorophyll",
          "sst"
        ]
      },
      {
        "date": "2026-03-26",
        "days_ago": 10,
        "similarity_score": 0.679,
        "signals_involved": [
          "wind_speed",
          "ph",
          "sst",
          "turbidity"
        ],
        "avg_severity": 2.63,
        "num_anomalies": 16,
        "outcome": "Unknown",
        "signals_in_common": [
          "turbidity",
          "wind_speed",
          "sst"
        ]
      },
      {
        "date": "2026-03-27",
        "days_ago": 9,
        "similarity_score": 0.658,
        "signals_involved": [
          "turbidity",
          "wind_speed",
          "chlorophyll"
        ],
        "avg_severity": 3.24,
        "num_anomalies": 6,
        "outcome": "Unknown",
        "signals_in_common": [
          "turbidity",
          "chlorophyll",
          "wind_speed"
        ]
      }
    ],
    "insight": "\u26a0\ufe0f Similar pattern detected: This matches an event from 4 days ago (similarity: 75%). Outcome then: Unknown. Common signals: turbidity, chlorophyll, wind_speed."
  },
  "/api/zones/zone_kutch": {
    "id": "zone_kutch",
    "name": "Gulf of Kutch",
    "region": "Arabian Sea",
    "lat": 22.8712,
    "lng": 69.6704,
    "description": "Marine national park, coral reefs, tidal flats ecosystem",
    "current_sensitivity": 1.0,
    "alert_count_24h": 20,
    "anomaly_score": 0.024
  },
  "/api/zones/zone_kutch/readings?limit=24": {
    "zone_id": "zone_kutch",
    "zone_name": "Gulf of Kutch",
    "total_readings": 2190,
    "readings": [
      {
        "timestamp": "2026-01-05T09:00:00",
        "zone_id": "zone_kutch",
        "sst": 27.096,
        "chlorophyll": 0.6231,
        "wind_speed": 8.35,
        "ph": 8.215,
        "turbidity": 4.61
      },
      {
        "timestamp": "2026-01-05T10:00:00",
        "zone_id": "zone_kutch",
        "sst": 27.021,
        "chlorophyll": 0.4744,
        "wind_speed": 4.85,
        "ph": 8.211,
        "turbidity": 4.84
      },
      {
        "timestamp": "2026-01-05T11:00:00",
        "zone_id": "zone_kutch",
        "sst": 26.784,
        "chlorophyll": 0.6177,
        "wind_speed": 5.86,
        "ph": 8.221,
        "turbidity": 5.15
      },
      {
        "timestamp": "2026-01-05T12:00:00",
        "zone_id": "zone_kutch",
        "sst": 26.418,
        "chlorophyll": 0.6385,
        "wind_speed": 6.39,
        "ph": 8.192,
        "turbidity": 4.14
      },
      {
        "timestamp": "2026-01-05T13:00:00",
        "zone_id": "zone_kutch",
        "sst": 26.289,
        "chlorophyll": 0.501,
        "wind_speed": 5.12,
        "ph": 8.205,
        "turbidity": 4.65
      },
      {
        "timestamp": "2026-01-05T14:00:00",
        "zone_id": "zone_kutch",
        "sst": 26.327,
        "chlorophyll": 0.5535,
        "wind_speed": 4.01,
        "ph": 8.158,
        "turbidity": 4.79
      },
      {
        "timestamp": "2026-01-05T15:00:00",
        "zone_id": "zone_kutch",
        "sst": 26.172,
        "chlorophyll": 0.5132,
        "wind_speed": 6.77,
        "ph": 8.185,
        "turbidity": 5.33
      },
      {
        "timestamp": "2026-01-05T16:00:00",
        "zone_id": "zone_kutch",
        "sst": 25.683,
        "chlorophyll": 0.4465,
        "wind_speed": 5.51,
        "ph": 8.185,
        "turbidity": 4.74
      },
      {
        "timestamp": "2026-01-05T17:00:00",
        "zone_id": "zone_kutch",
        "sst": 25.703,
        "chlorophyll": 0.5104,
        "wind_speed": 4.32,
        "ph": 8.18,
        "turbidity": 4.63
      },
      {
        "timestamp": "2026-01-05T18:00:00",
        "zone_id": "zone_kutch",
        "sst": 25.475,
        "chlorophyll": 0.4176,
        "wind_speed": 4.61,
        "ph": 8.185,
        "turbidity": 4.08
      },
      {
        "timestamp": "2026-01-05T19:00:00",
        "zone_id": "zone_kutch",
        "sst": 25.587,
        "chlorophyll": 0.4106,
        "wind_speed": 4.22,
        "ph": 8.173,
        "turbidity": 4.98
      },
      {
        "timestamp": "2026-01-05T20:00:00",
        "zone_id": "zone_kutch",
        "sst": 25.776,
        "chlorophyll": 0.4007,
        "wind_speed": 4.01,
        "ph": 8.174,
        "turbidity": 4.7
      },
      {
        "timestamp": "2026-01-05T21:00:00",
        "zone_id": "zone_kutch",
        "sst": 25.828,
        "chlorophyll": 0.4935,
        "wind_speed": 5.27,
        "ph": 8.176,
        "turbidity": 4.39
      },
      {
        "timestamp": "2026-01-05T22:00:00",
        "zone_id": "zone_kutch",
        "sst": 26.032,
        "chlorophyll": 0.4272,
        "wind_speed": 4.95,
        "ph": 8.215,
        "turbidity": 5.64
      },
      {
        "timestamp": "2026-01-05T23:00:00",
        "zone_id": "zone_kutch",
        "sst": 26.339,
        "chlorophyll": 0.5718,
        "wind_speed": 6.36,
        "ph": 8.203,
        "turbidity": 6.18
      },
      {
        "timestamp": "2026-01-06T00:00:00",
        "zone_id": "zone_kutch",
        "sst": 26.499,
        "chlorophyll": 0.5645,
        "wind_speed": 5.21,
        "ph": 8.188,
        "turbidity": 5.06
      },
      {
        "timestamp": "2026-01-06T01:00:00",
        "zone_id": "zone_kutch",
        "sst": 26.879,
        "chlorophyll": 0.6206,
        "wind_speed": 6.15,
        "ph": 8.203,
        "turbidity": 4.9
      },
      {
        "timestamp": "2026-01-06T02:00:00",
        "zone_id": "zone_kutch",
        "sst": 27.183,
        "chlorophyll": 0.5545,
        "wind_speed": 6.86,
        "ph": 8.2,
        "turbidity": 5.6
      },
      {
        "timestamp": "2026-01-06T03:00:00",
        "zone_id": "zone_kutch",
        "sst": 27.003,
        "chlorophyll": 0.5679,
        "wind_speed": 5.95,
        "ph": 8.221,
        "turbidity": 5.43
      },
      {
        "timestamp": "2026-01-06T04:00:00",
        "zone_id": "zone_kutch",
        "sst": 27.439,
        "chlorophyll": 0.6537,
        "wind_speed": 5.89,
        "ph": 8.211,
        "turbidity": 6.41
      },
      {
        "timestamp": "2026-01-06T05:00:00",
        "zone_id": "zone_kutch",
        "sst": 27.289,
        "chlorophyll": 0.6299,
        "wind_speed": 7.46,
        "ph": 8.229,
        "turbidity": 5.3
      },
      {
        "timestamp": "2026-01-06T06:00:00",
        "zone_id": "zone_kutch",
        "sst": 27.568,
        "chlorophyll": 0.7157,
        "wind_speed": 6.04,
        "ph": 8.268,
        "turbidity": 5.3
      },
      {
        "timestamp": "2026-01-06T07:00:00",
        "zone_id": "zone_kutch",
        "sst": 27.535,
        "chlorophyll": 0.605,
        "wind_speed": 6.47,
        "ph": 8.216,
        "turbidity": 5.68
      },
      {
        "timestamp": "2026-01-06T08:00:00",
        "zone_id": "zone_kutch",
        "sst": 27.387,
        "chlorophyll": 0.6082,
        "wind_speed": 7.01,
        "ph": 8.228,
        "turbidity": 5.5
      }
    ]
  },
  "/api/rootcause/zone_kutch": {
    "zone_id": "zone_kutch",
    "zone_name": "Gulf of Kutch",
    "analysis_window": "48 hours",
    "deviations": {
      "sst": -0.395,
      "chlorophyll": -0.053,
      "wind_speed": -1.171,
      "ph": 0.002,
      "turbidity": -0.95
    },
    "anomalous_signals": [],
    "root_causes": [],
    "primary_cause": {
      "cause": "No significant causal pattern detected",
      "mechanism": "Current deviations are within normal variability range",
      "confidence": 0.5
    },
    "total_causes_identified": 0
  },
  "/api/cascade?source_zone=zone_kutch": {
    "total_predictions": 0,
    "active_cascades": 0,
    "predictions": []
  },
  "/api/impact/zone_kutch?severity=0.5&duration_days=7": {
    "zone_id": "zone_kutch",
    "zone_name": "Gulf of Kutch",
    "severity": 0.5,
    "duration_days": 7,
    "signals_analyzed": [
      "turbidity",
      "chlorophyll",
      "wind_speed",
      "sst",
      "ph"
    ],
    "economic_impact": {
      "total_impact_crore": 112.1,
      "fishing_impact_crore": 2.67,
      "shipping_impact_crore": 85.54,
      "tourism_impact_crore": 23.89,
      "currency": "INR",
      "unit": "crore (1 crore = 10 million)"
    },
    "social_impact": {
      "fishing_families_affected": 2437,
      "population_affected_lakh": 0.29,
      "key_industries_at_risk": [
        "Mundra Port",
        "Salt Industry",
        "Marine National Park"
      ],
      "protected_areas_at_risk": [
        "Marine National Park, Gulf of Kutch",
        "Narayan Sarovar Sanctuary"
      ]
    },
    "vulnerability_index": 0.65,
    "impact_summary": "The moderate high turbidity and algal bloom event at Gulf of Kutch has an estimated economic impact of \u20b9112.1 crore, potentially affecting 2,437 fishing families. Immediate advisory recommended."
  },
  "/api/time-to-risk/zone_kutch": {
    "zone_id": "zone_kutch",
    "zone_name": "Gulf of Kutch",
    "analysis_window": "7 days of trend data",
    "projection_horizon": "7 days forward",
    "warnings": [
      {
        "signal": "sst",
        "current_value": 27.902,
        "baseline": 27.0,
        "current_deviation": 0.902,
        "trend": "increasing",
        "rate_per_hour": 0.00882,
        "rate_per_day": 0.212,
        "time_to_risk_levels": {
          "low": 11.1,
          "medium": 124.4
        },
        "human_readable": "SST increasing at 0.21/day \u2014 will reach LOW in ~11 hours (0.5 days)"
      }
    ],
    "summary": {
      "total_signals_analyzed": 5,
      "signals_trending_to_risk": 1,
      "already_at_risk": 0,
      "risk_within_48h": 1,
      "overall_urgency": "HIGH"
    }
  },
  "/api/memory/zone_kutch": {
    "zone_id": "zone_kutch",
    "zone_name": "Gulf of Kutch",
    "current_anomaly_signals": [
      "turbidity",
      "chlorophyll",
      "wind_speed",
      "sst",
      "ph"
    ],
    "current_severity": 3.05,
    "similar_events": [
      {
        "date": "2026-03-28",
        "days_ago": 8,
        "similarity_score": 0.862,
        "signals_involved": [
          "turbidity",
          "wind_speed",
          "chlorophyll",
          "sst",
          "ph"
        ],
        "avg_severity": 2.0,
        "num_anomalies": 19,
        "outcome": "Unknown",
        "signals_in_common": [
          "turbidity",
          "chlorophyll",
          "wind_speed",
          "sst",
          "ph"
        ]
      },
      {
        "date": "2026-02-07",
        "days_ago": 57,
        "similarity_score": 0.822,
        "signals_involved": [
          "turbidity",
          "wind_speed",
          "ph",
          "sst"
        ],
        "avg_severity": 2.61,
        "num_anomalies": 7,
        "outcome": "Unknown",
        "signals_in_common": [
          "turbidity",
          "ph",
          "wind_speed",
          "sst"
        ]
      },
      {
        "date": "2026-03-30",
        "days_ago": 6,
        "similarity_score": 0.794,
        "signals_involved": [
          "turbidity",
          "ph",
          "sst",
          "chlorophyll"
        ],
        "avg_severity": 2.4,
        "num_anomalies": 5,
        "outcome": "Unknown",
        "signals_in_common": [
          "turbidity",
          "chlorophyll",
          "ph",
          "sst"
        ]
      },
      {
        "date": "2026-04-04",
        "days_ago": 1,
        "similarity_score": 0.759,
        "signals_involved": [
          "turbidity",
          "wind_speed",
          "chlorophyll",
          "sst",
          "ph"
        ],
        "avg_severity": 4.89,
        "num_anomalies": 97,
        "outcome": "Unknown",
        "signals_in_common": [
          "turbidity",
          "chlorophyll",
          "wind_speed",
          "sst",
          "ph"
        ]
      },
      {
        "date": "2026-02-26",
        "days_ago": 38,
        "similarity_score": 0.756,
        "signals_involved": [
          "wind_speed",
          "sst",
          "turbidity"
        ],
        "avg_severity": 3.08,
        "num_anomalies": 4,
        "outcome": "Unknown",
        "signals_in_common": [
          "turbidity",
          "wind_speed",
          "sst"
        ]
      }
    ],
    "insight": "\u26a0\ufe0f Similar pattern detected: This matches an event from 8 days ago (similarity: 86%). Outcome then: Unknown. Common signals: turbidity, chlorophyll, wind_speed, sst, ph."
  },
  "/api/zones/zone_andaman": {
    "id": "zone_andaman",
    "name": "Andaman Islands",
    "region": "Andaman Sea",
    "lat": 11.7401,
    "lng": 92.6586,
    "description": "Pristine coral reefs, cyclone genesis zone, marine protected area",
    "current_sensitivity": 1.0,
    "alert_count_24h": 10,
    "anomaly_score": 0.046
  },
  "/api/zones/zone_andaman/readings?limit=24": {
    "zone_id": "zone_andaman",
    "zone_name": "Andaman Islands",
    "total_readings": 2190,
    "readings": [
      {
        "timestamp": "2026-01-05T09:00:00",
        "zone_id": "zone_andaman",
        "sst": 29.507,
        "chlorophyll": 0.3038,
        "wind_speed": 3.94,
        "ph": 8.197,
        "turbidity": 2.68
      },
      {
        "timestamp": "2026-01-05T10:00:00",
        "zone_id": "zone_andaman",
        "sst": 29.335,
        "chlorophyll": 0.2887,
        "wind_speed": 3.98,
        "ph": 8.231,
        "turbidity": 2.39
      },
      {
        "timestamp": "2026-01-05T11:00:00",
        "zone_id": "zone_andaman",
        "sst": 28.938,
        "chlorophyll": 0.2482,
        "wind_speed": 3.34,
        "ph": 8.198,
        "turbidity": 2.84
      },
      {
        "timestamp": "2026-01-05T12:00:00",
        "zone_id": "zone_andaman",
        "sst": 28.631,
        "chlorophyll": 0.2492,
        "wind_speed": 2.84,
        "ph": 8.225,
        "turbidity": 2.58
      },
      {
        "timestamp": "2026-01-05T13:00:00",
        "zone_id": "zone_andaman",
        "sst": 28.625,
        "chlorophyll": 0.2916,
        "wind_speed": 3.3,
        "ph": 8.19,
        "turbidity": 2.29
      },
      {
        "timestamp": "2026-01-05T14:00:00",
        "zone_id": "zone_andaman",
        "sst": 28.278,
        "chlorophyll": 0.2533,
        "wind_speed": 1.92,
        "ph": 8.197,
        "turbidity": 2.6
      },
      {
        "timestamp": "2026-01-05T15:00:00",
        "zone_id": "zone_andaman",
        "sst": 28.201,
        "chlorophyll": 0.2515,
        "wind_speed": 1.46,
        "ph": 8.167,
        "turbidity": 2.23
      },
      {
        "timestamp": "2026-01-05T16:00:00",
        "zone_id": "zone_andaman",
        "sst": 28.456,
        "chlorophyll": 0.2705,
        "wind_speed": 2.77,
        "ph": 8.22,
        "turbidity": 2.3
      },
      {
        "timestamp": "2026-01-05T17:00:00",
        "zone_id": "zone_andaman",
        "sst": 28.275,
        "chlorophyll": 0.2201,
        "wind_speed": 0.9,
        "ph": 8.192,
        "turbidity": 2.27
      },
      {
        "timestamp": "2026-01-05T18:00:00",
        "zone_id": "zone_andaman",
        "sst": 28.021,
        "chlorophyll": 0.2415,
        "wind_speed": 3.76,
        "ph": 8.179,
        "turbidity": 2.12
      },
      {
        "timestamp": "2026-01-05T19:00:00",
        "zone_id": "zone_andaman",
        "sst": 28.224,
        "chlorophyll": 0.174,
        "wind_speed": 1.96,
        "ph": 8.215,
        "turbidity": 2.4
      },
      {
        "timestamp": "2026-01-05T20:00:00",
        "zone_id": "zone_andaman",
        "sst": 28.39,
        "chlorophyll": 0.2549,
        "wind_speed": 1.32,
        "ph": 8.218,
        "turbidity": 2.63
      },
      {
        "timestamp": "2026-01-05T21:00:00",
        "zone_id": "zone_andaman",
        "sst": 28.542,
        "chlorophyll": 0.2568,
        "wind_speed": 1.98,
        "ph": 8.197,
        "turbidity": 2.84
      },
      {
        "timestamp": "2026-01-05T22:00:00",
        "zone_id": "zone_andaman",
        "sst": 28.711,
        "chlorophyll": 0.2777,
        "wind_speed": 2.17,
        "ph": 8.185,
        "turbidity": 2.3
      },
      {
        "timestamp": "2026-01-05T23:00:00",
        "zone_id": "zone_andaman",
        "sst": 28.757,
        "chlorophyll": 0.251,
        "wind_speed": 3.47,
        "ph": 8.187,
        "turbidity": 2.65
      },
      {
        "timestamp": "2026-01-06T00:00:00",
        "zone_id": "zone_andaman",
        "sst": 29.196,
        "chlorophyll": 0.2952,
        "wind_speed": 2.5,
        "ph": 8.194,
        "turbidity": 3.05
      },
      {
        "timestamp": "2026-01-06T01:00:00",
        "zone_id": "zone_andaman",
        "sst": 29.537,
        "chlorophyll": 0.2911,
        "wind_speed": 4.78,
        "ph": 8.188,
        "turbidity": 2.85
      },
      {
        "timestamp": "2026-01-06T02:00:00",
        "zone_id": "zone_andaman",
        "sst": 29.609,
        "chlorophyll": 0.2823,
        "wind_speed": 3.06,
        "ph": 8.227,
        "turbidity": 2.54
      },
      {
        "timestamp": "2026-01-06T03:00:00",
        "zone_id": "zone_andaman",
        "sst": 29.413,
        "chlorophyll": 0.3111,
        "wind_speed": 5.31,
        "ph": 8.206,
        "turbidity": 2.24
      },
      {
        "timestamp": "2026-01-06T04:00:00",
        "zone_id": "zone_andaman",
        "sst": 29.476,
        "chlorophyll": 0.2966,
        "wind_speed": 2.78,
        "ph": 8.23,
        "turbidity": 1.99
      },
      {
        "timestamp": "2026-01-06T05:00:00",
        "zone_id": "zone_andaman",
        "sst": 29.932,
        "chlorophyll": 0.2861,
        "wind_speed": 3.85,
        "ph": 8.224,
        "turbidity": 2.84
      },
      {
        "timestamp": "2026-01-06T06:00:00",
        "zone_id": "zone_andaman",
        "sst": 29.781,
        "chlorophyll": 0.3037,
        "wind_speed": 4.46,
        "ph": 8.218,
        "turbidity": 3.22
      },
      {
        "timestamp": "2026-01-06T07:00:00",
        "zone_id": "zone_andaman",
        "sst": 29.83,
        "chlorophyll": 0.3351,
        "wind_speed": 5.58,
        "ph": 8.203,
        "turbidity": 2.44
      },
      {
        "timestamp": "2026-01-06T08:00:00",
        "zone_id": "zone_andaman",
        "sst": 29.918,
        "chlorophyll": 0.3172,
        "wind_speed": 5.09,
        "ph": 8.223,
        "turbidity": 2.69
      }
    ]
  },
  "/api/rootcause/zone_andaman": {
    "zone_id": "zone_andaman",
    "zone_name": "Andaman Islands",
    "analysis_window": "48 hours",
    "deviations": {
      "sst": -0.399,
      "chlorophyll": -0.023,
      "wind_speed": -0.981,
      "ph": 0.003,
      "turbidity": -0.417
    },
    "anomalous_signals": [],
    "root_causes": [],
    "primary_cause": {
      "cause": "No significant causal pattern detected",
      "mechanism": "Current deviations are within normal variability range",
      "confidence": 0.5
    },
    "total_causes_identified": 0
  },
  "/api/cascade?source_zone=zone_andaman": {
    "total_predictions": 4,
    "active_cascades": 0,
    "predictions": [
      {
        "source_zone_id": "zone_andaman",
        "source_zone_name": "Andaman Islands",
        "target_zone_id": "zone_chennai",
        "target_zone_name": "Chennai Coast",
        "cascade_probability": 0.65,
        "adjacency_strength": 0.45,
        "propagation_days_min": 3,
        "propagation_days_max": 7,
        "cascading_signals": [
          "chlorophyll",
          "sst"
        ],
        "source_severity": "critical",
        "source_priority_score": 0.93,
        "cascade_in_progress": false,
        "mechanism": "Cross-basin atmospheric teleconnection",
        "recommended_action": "WATCH: Increase monitoring frequency at Chennai Coast. Notify regional coordinator."
      },
      {
        "source_zone_id": "zone_andaman",
        "source_zone_name": "Andaman Islands",
        "target_zone_id": "zone_vizag",
        "target_zone_name": "Visakhapatnam Coast",
        "cascade_probability": 0.59,
        "adjacency_strength": 0.35,
        "propagation_days_min": 7,
        "propagation_days_max": 14,
        "cascading_signals": [
          "chlorophyll",
          "sst"
        ],
        "source_severity": "critical",
        "source_priority_score": 0.93,
        "cascade_in_progress": false,
        "mechanism": "Cross-basin atmospheric teleconnection",
        "recommended_action": "WATCH: Increase monitoring frequency at Visakhapatnam Coast. Notify regional coordinator."
      },
      {
        "source_zone_id": "zone_andaman",
        "source_zone_name": "Andaman Islands",
        "target_zone_id": "zone_sundarbans",
        "target_zone_name": "Sundarbans Delta",
        "cascade_probability": 0.56,
        "adjacency_strength": 0.3,
        "propagation_days_min": 7,
        "propagation_days_max": 14,
        "cascading_signals": [
          "chlorophyll",
          "sst"
        ],
        "source_severity": "critical",
        "source_priority_score": 0.93,
        "cascade_in_progress": false,
        "mechanism": "Cross-basin atmospheric teleconnection",
        "recommended_action": "WATCH: Increase monitoring frequency at Sundarbans Delta. Notify regional coordinator."
      },
      {
        "source_zone_id": "zone_andaman",
        "source_zone_name": "Andaman Islands",
        "target_zone_id": "zone_kochi",
        "target_zone_name": "Kochi Coast",
        "cascade_probability": 0.5,
        "adjacency_strength": 0.2,
        "propagation_days_min": 7,
        "propagation_days_max": 14,
        "cascading_signals": [
          "chlorophyll",
          "sst"
        ],
        "source_severity": "critical",
        "source_priority_score": 0.93,
        "cascade_in_progress": false,
        "mechanism": "Cross-basin atmospheric teleconnection",
        "recommended_action": "WATCH: Increase monitoring frequency at Kochi Coast. Notify regional coordinator."
      }
    ]
  },
  "/api/impact/zone_andaman?severity=0.5&duration_days=7": {
    "zone_id": "zone_andaman",
    "zone_name": "Andaman Islands",
    "severity": 0.5,
    "duration_days": 7,
    "signals_analyzed": [
      "wind_speed",
      "ph",
      "sst",
      "chlorophyll"
    ],
    "economic_impact": {
      "total_impact_crore": 45.29,
      "fishing_impact_crore": 0.96,
      "shipping_impact_crore": 2.33,
      "tourism_impact_crore": 42.0,
      "currency": "INR",
      "unit": "crore (1 crore = 10 million)"
    },
    "social_impact": {
      "fishing_families_affected": 2700,
      "population_affected_lakh": 0.18,
      "key_industries_at_risk": [
        "Eco-Tourism",
        "Fishing",
        "Coconut",
        "Marine Research"
      ],
      "protected_areas_at_risk": [
        "Mahatma Gandhi Marine NP",
        "Rani Jhansi Marine NP",
        "Saddle Peak NP"
      ]
    },
    "vulnerability_index": 0.6,
    "impact_summary": "The moderate high wind and acidification event at Andaman Islands has an estimated economic impact of \u20b945.29 crore, potentially affecting 2,700 fishing families. Immediate advisory recommended."
  },
  "/api/time-to-risk/zone_andaman": {
    "zone_id": "zone_andaman",
    "zone_name": "Andaman Islands",
    "analysis_window": "7 days of trend data",
    "projection_horizon": "7 days forward",
    "warnings": [
      {
        "signal": "sst",
        "current_value": 30.295,
        "baseline": 29.5,
        "current_deviation": 0.795,
        "trend": "increasing",
        "rate_per_hour": 0.01042,
        "rate_per_day": 0.25,
        "time_to_risk_levels": {
          "low": 19.7,
          "medium": 115.6
        },
        "human_readable": "SST increasing at 0.25/day \u2014 will reach LOW in ~20 hours (0.8 days)"
      }
    ],
    "summary": {
      "total_signals_analyzed": 5,
      "signals_trending_to_risk": 1,
      "already_at_risk": 0,
      "risk_within_48h": 1,
      "overall_urgency": "HIGH"
    }
  },
  "/api/memory/zone_andaman": {
    "zone_id": "zone_andaman",
    "zone_name": "Andaman Islands",
    "current_anomaly_signals": [
      "wind_speed",
      "ph",
      "sst",
      "chlorophyll"
    ],
    "current_severity": 2.54,
    "similar_events": [
      {
        "date": "2026-02-01",
        "days_ago": 63,
        "similarity_score": 0.925,
        "signals_involved": [
          "wind_speed",
          "chlorophyll",
          "ph",
          "sst"
        ],
        "avg_severity": 3.02,
        "num_anomalies": 9,
        "outcome": "Unknown",
        "signals_in_common": [
          "ph",
          "chlorophyll",
          "wind_speed",
          "sst"
        ]
      },
      {
        "date": "2026-03-31",
        "days_ago": 5,
        "similarity_score": 0.798,
        "signals_involved": [
          "turbidity",
          "wind_speed",
          "chlorophyll",
          "sst",
          "ph"
        ],
        "avg_severity": 2.02,
        "num_anomalies": 31,
        "outcome": "Unknown",
        "signals_in_common": [
          "chlorophyll",
          "ph",
          "wind_speed",
          "sst"
        ]
      },
      {
        "date": "2026-03-22",
        "days_ago": 14,
        "similarity_score": 0.772,
        "signals_involved": [
          "ph",
          "chlorophyll",
          "sst"
        ],
        "avg_severity": 3.04,
        "num_anomalies": 7,
        "outcome": "Unknown",
        "signals_in_common": [
          "chlorophyll",
          "ph",
          "sst"
        ]
      },
      {
        "date": "2026-01-23",
        "days_ago": 72,
        "similarity_score": 0.698,
        "signals_involved": [
          "chlorophyll",
          "sst"
        ],
        "avg_severity": 2.53,
        "num_anomalies": 4,
        "outcome": "Unknown",
        "signals_in_common": [
          "chlorophyll",
          "sst"
        ]
      },
      {
        "date": "2026-02-22",
        "days_ago": 42,
        "similarity_score": 0.69,
        "signals_involved": [
          "chlorophyll",
          "sst"
        ],
        "avg_severity": 2.61,
        "num_anomalies": 2,
        "outcome": "Unknown",
        "signals_in_common": [
          "chlorophyll",
          "sst"
        ]
      }
    ],
    "insight": "\u26a0\ufe0f Similar pattern detected: This matches an event from 63 days ago (similarity: 92%). Outcome then: Unknown. Common signals: ph, chlorophyll, wind_speed, sst."
  },
  "/api/incident/377": {
    "report_id": "IR-2026-0377",
    "generated_at": "2026-04-05T08:37:10.238339+00:00",
    "classification": "CRITICAL",
    "header": {
      "title": "INCIDENT REPORT \u2014 IR-2026-0377",
      "zone": "Mumbai Coast",
      "zone_id": "zone_mumbai",
      "region": "Arabian Sea",
      "coordinates": "19.076\u00b0N, 72.8777\u00b0E",
      "event_type": "Multi-Signal Anomaly at Mumbai Coast",
      "severity": "critical",
      "priority_score": 1.0,
      "alert_timestamp": "2026-04-04T20:00:00"
    },
    "scoring_breakdown": {
      "magnitude_score": 1.0,
      "recency_score": 0.939,
      "trajectory_score": 0.669,
      "convergence_score": 1.0,
      "overall_priority": 1.0
    },
    "signals_involved": [
      "chlorophyll",
      "turbidity",
      "wind_speed",
      "sst",
      "ph"
    ],
    "signal_analysis": [
      {
        "signal": "chlorophyll",
        "description": "Algal blooms cause oxygen depletion, fish kills, and beach closures",
        "affected_sectors": [
          "fishing",
          "tourism",
          "water_quality"
        ]
      },
      {
        "signal": "turbidity",
        "description": "High turbidity reduces visibility, smothers coral, disrupts feeding",
        "affected_sectors": [
          "fishing",
          "coral_reefs",
          "tourism"
        ]
      },
      {
        "signal": "wind_speed",
        "description": "High winds halt fishing operations and delay shipping",
        "affected_sectors": [
          "shipping",
          "fishing",
          "coastal_infrastructure"
        ]
      },
      {
        "signal": "sst",
        "description": "Thermal stress disrupts fish migration patterns and coral health",
        "affected_sectors": [
          "fishing",
          "coral_reefs",
          "marine_biodiversity"
        ]
      },
      {
        "signal": "ph",
        "description": "Ocean acidification threatens shellfish and coral ecosystems",
        "affected_sectors": [
          "coral_reefs",
          "shellfish",
          "marine_biodiversity"
        ]
      }
    ],
    "timeline": [
      {
        "timestamp": "2026-04-04T23:00:00+00:00",
        "event": "SST anomaly detected: 33.99 (expected 31.52, deviation 7.8%)",
        "signal": "sst",
        "severity": "medium"
      },
      {
        "timestamp": "2026-04-04T23:00:00+00:00",
        "event": "SST anomaly detected: 33.99 (expected 31.52, deviation 7.8%)",
        "signal": "sst",
        "severity": "medium"
      },
      {
        "timestamp": "2026-04-04T23:00:00+00:00",
        "event": "PH anomaly detected: 8.08 (expected 8.01, deviation 0.8%)",
        "signal": "ph",
        "severity": "high"
      },
      {
        "timestamp": "2026-04-04T23:00:00+00:00",
        "event": "PH anomaly detected: 8.08 (expected 8.01, deviation 0.8%)",
        "signal": "ph",
        "severity": "high"
      },
      {
        "timestamp": "2026-04-04T23:00:00+00:00",
        "event": "PH anomaly detected: 8.08 (expected 8.01, deviation 0.8%)",
        "signal": "ph",
        "severity": "high"
      },
      {
        "timestamp": "2026-04-04T23:00:00+00:00",
        "event": "PH anomaly detected: 8.08 (expected 8.02, deviation 0.7%)",
        "signal": "ph",
        "severity": "high"
      },
      {
        "timestamp": "2026-04-04T23:00:00+00:00",
        "event": "PH anomaly detected: 8.08 (expected 8.02, deviation 0.7%)",
        "signal": "ph",
        "severity": "high"
      },
      {
        "timestamp": "2026-04-04T23:00:00+00:00",
        "event": "PH anomaly detected: 8.08 (expected 8.02, deviation 0.7%)",
        "signal": "ph",
        "severity": "high"
      },
      {
        "timestamp": "2026-04-04T23:00:00+00:00",
        "event": "PH anomaly detected: 8.08 (expected 8.02, deviation 0.7%)",
        "signal": "ph",
        "severity": "high"
      },
      {
        "timestamp": "2026-04-04T23:00:00+00:00",
        "event": "PH anomaly detected: 8.08 (expected 8.02, deviation 0.7%)",
        "signal": "ph",
        "severity": "high"
      },
      {
        "timestamp": "2026-04-04T23:00:00+00:00",
        "event": "PH anomaly detected: 8.08 (expected 8.02, deviation 0.7%)",
        "signal": "ph",
        "severity": "high"
      },
      {
        "timestamp": "2026-04-04T23:00:00+00:00",
        "event": "PH anomaly detected: 8.08 (expected 8.02, deviation 0.6%)",
        "signal": "ph",
        "severity": "high"
      },
      {
        "timestamp": "2026-04-04T23:00:00+00:00",
        "event": "PH anomaly detected: 8.08 (expected 8.03, deviation 0.6%)",
        "signal": "ph",
        "severity": "high"
      },
      {
        "timestamp": "2026-04-04T23:00:00+00:00",
        "event": "PH anomaly detected: 8.08 (expected 8.03, deviation 0.5%)",
        "signal": "ph",
        "severity": "high"
      },
      {
        "timestamp": "2026-04-04T23:00:00+00:00",
        "event": "CHLOROPHYLL anomaly detected: 1.38 (expected 1.75, deviation 20.9%)",
        "signal": "chlorophyll",
        "severity": "high"
      }
    ],
    "economic_impact": {
      "total_impact_crore": 657.72,
      "fishing_impact_crore": 27.02,
      "shipping_impact_crore": 349.56,
      "tourism_impact_crore": 281.14,
      "currency": "INR",
      "unit": "crore (1 crore = 10 million)"
    },
    "social_impact": {
      "fishing_families_affected": 20400,
      "population_affected_lakh": 4.08,
      "key_industries_at_risk": [
        "Fishing",
        "Shipping (JNPT)",
        "Coastal Tourism",
        "Salt Pans"
      ],
      "protected_areas_at_risk": [
        "Thane Creek Flamingo Sanctuary"
      ]
    },
    "impact_summary": "The severe algal bloom and high turbidity event at Mumbai Coast has an estimated economic impact of \u20b9657.72 crore, potentially affecting 20,400 fishing families. Immediate advisory recommended.",
    "system_response": {
      "zone_sensitivity_current": 1.1976,
      "alert_suppressed": false,
      "feedback_received": null,
      "total_feedback_entries": 10,
      "adaptive_learning": "Memory Agent has processed feedback to adjust zone sensitivity"
    },
    "recommended_actions": [
      "Issue fishing advisory: elevated SST may alter fish migration and spawning patterns.",
      "Alert coral reef monitoring stations for potential bleaching event.",
      "Deploy water sampling teams to confirm algal bloom species identification.",
      "Issue beach advisory if HAB (Harmful Algal Bloom) confirmed.",
      "Issue small craft advisory for fishing vessels.",
      "Coordinate with Indian Navy / Coast Guard for maritime safety bulletin.",
      "Notify District Collector and State Disaster Management Authority.",
      "Prepare situation report for Ministry of Earth Sciences.",
      "Coordinate with Fisheries Department: ~20,400 fishing families may need advisory/support."
    ],
    "data_sources": [
      "NOAA ERDDAP (Sea Surface Temperature, Chlorophyll-a)",
      "Open-Meteo (Wind Speed, Weather)",
      "OpenAQ (Air Quality PM2.5)",
      "NASA EONET (Natural Events)",
      "Isolation Forest Anomaly Detection",
      "Holt-Winters Probabilistic Forecasting"
    ],
    "disclaimer": "This report is auto-generated by the Environmental Sentinel AI system. Economic estimates are based on statistical models and publicly available data. Verify with ground-truth observations before policy decisions."
  },
  "/api/incident/761": {
    "report_id": "IR-2026-0761",
    "generated_at": "2026-04-05T08:37:10.248852+00:00",
    "classification": "CRITICAL",
    "header": {
      "title": "INCIDENT REPORT \u2014 IR-2026-0761",
      "zone": "Mumbai Coast",
      "zone_id": "zone_mumbai",
      "region": "Arabian Sea",
      "coordinates": "19.076\u00b0N, 72.8777\u00b0E",
      "event_type": "Multi-Signal Anomaly at Mumbai Coast",
      "severity": "critical",
      "priority_score": 1.0,
      "alert_timestamp": "2026-04-05T06:33:28.828835+00:00"
    },
    "scoring_breakdown": {
      "magnitude_score": 1.0,
      "recency_score": 0.994,
      "trajectory_score": 1.0,
      "convergence_score": 0.9,
      "overall_priority": 1.0
    },
    "signals_involved": [
      "ph",
      "sst",
      "turbidity",
      "chlorophyll"
    ],
    "signal_analysis": [
      {
        "signal": "ph",
        "description": "Ocean acidification threatens shellfish and coral ecosystems",
        "affected_sectors": [
          "coral_reefs",
          "shellfish",
          "marine_biodiversity"
        ]
      },
      {
        "signal": "sst",
        "description": "Thermal stress disrupts fish migration patterns and coral health",
        "affected_sectors": [
          "fishing",
          "coral_reefs",
          "marine_biodiversity"
        ]
      },
      {
        "signal": "turbidity",
        "description": "High turbidity reduces visibility, smothers coral, disrupts feeding",
        "affected_sectors": [
          "fishing",
          "coral_reefs",
          "tourism"
        ]
      },
      {
        "signal": "chlorophyll",
        "description": "Algal blooms cause oxygen depletion, fish kills, and beach closures",
        "affected_sectors": [
          "fishing",
          "tourism",
          "water_quality"
        ]
      }
    ],
    "timeline": [
      {
        "timestamp": "2026-04-04T23:00:00+00:00",
        "event": "SST anomaly detected: 33.99 (expected 31.52, deviation 7.8%)",
        "signal": "sst",
        "severity": "medium"
      },
      {
        "timestamp": "2026-04-04T23:00:00+00:00",
        "event": "SST anomaly detected: 33.99 (expected 31.52, deviation 7.8%)",
        "signal": "sst",
        "severity": "medium"
      },
      {
        "timestamp": "2026-04-04T23:00:00+00:00",
        "event": "PH anomaly detected: 8.08 (expected 8.01, deviation 0.8%)",
        "signal": "ph",
        "severity": "high"
      },
      {
        "timestamp": "2026-04-04T23:00:00+00:00",
        "event": "PH anomaly detected: 8.08 (expected 8.01, deviation 0.8%)",
        "signal": "ph",
        "severity": "high"
      },
      {
        "timestamp": "2026-04-04T23:00:00+00:00",
        "event": "PH anomaly detected: 8.08 (expected 8.01, deviation 0.8%)",
        "signal": "ph",
        "severity": "high"
      },
      {
        "timestamp": "2026-04-04T23:00:00+00:00",
        "event": "PH anomaly detected: 8.08 (expected 8.02, deviation 0.7%)",
        "signal": "ph",
        "severity": "high"
      },
      {
        "timestamp": "2026-04-04T23:00:00+00:00",
        "event": "PH anomaly detected: 8.08 (expected 8.02, deviation 0.7%)",
        "signal": "ph",
        "severity": "high"
      },
      {
        "timestamp": "2026-04-04T23:00:00+00:00",
        "event": "PH anomaly detected: 8.08 (expected 8.02, deviation 0.7%)",
        "signal": "ph",
        "severity": "high"
      },
      {
        "timestamp": "2026-04-04T23:00:00+00:00",
        "event": "PH anomaly detected: 8.08 (expected 8.02, deviation 0.7%)",
        "signal": "ph",
        "severity": "high"
      },
      {
        "timestamp": "2026-04-04T23:00:00+00:00",
        "event": "PH anomaly detected: 8.08 (expected 8.02, deviation 0.7%)",
        "signal": "ph",
        "severity": "high"
      },
      {
        "timestamp": "2026-04-04T23:00:00+00:00",
        "event": "PH anomaly detected: 8.08 (expected 8.02, deviation 0.7%)",
        "signal": "ph",
        "severity": "high"
      },
      {
        "timestamp": "2026-04-04T23:00:00+00:00",
        "event": "PH anomaly detected: 8.08 (expected 8.02, deviation 0.6%)",
        "signal": "ph",
        "severity": "high"
      },
      {
        "timestamp": "2026-04-04T23:00:00+00:00",
        "event": "PH anomaly detected: 8.08 (expected 8.03, deviation 0.6%)",
        "signal": "ph",
        "severity": "high"
      },
      {
        "timestamp": "2026-04-04T23:00:00+00:00",
        "event": "PH anomaly detected: 8.08 (expected 8.03, deviation 0.5%)",
        "signal": "ph",
        "severity": "high"
      },
      {
        "timestamp": "2026-04-04T23:00:00+00:00",
        "event": "CHLOROPHYLL anomaly detected: 1.38 (expected 1.75, deviation 20.9%)",
        "signal": "chlorophyll",
        "severity": "high"
      }
    ],
    "economic_impact": {
      "total_impact_crore": 372.74,
      "fishing_impact_crore": 18.71,
      "shipping_impact_crore": 126.44,
      "tourism_impact_crore": 227.59,
      "currency": "INR",
      "unit": "crore (1 crore = 10 million)"
    },
    "social_impact": {
      "fishing_families_affected": 20400,
      "population_affected_lakh": 4.08,
      "key_industries_at_risk": [
        "Fishing",
        "Shipping (JNPT)",
        "Coastal Tourism",
        "Salt Pans"
      ],
      "protected_areas_at_risk": [
        "Thane Creek Flamingo Sanctuary"
      ]
    },
    "impact_summary": "The severe acidification and thermal stress event at Mumbai Coast has an estimated economic impact of \u20b9372.74 crore, potentially affecting 20,400 fishing families. Immediate advisory recommended.",
    "system_response": {
      "zone_sensitivity_current": 1.1976,
      "alert_suppressed": false,
      "feedback_received": null,
      "total_feedback_entries": 10,
      "adaptive_learning": "Memory Agent has processed feedback to adjust zone sensitivity"
    },
    "recommended_actions": [
      "Issue fishing advisory: elevated SST may alter fish migration and spawning patterns.",
      "Alert coral reef monitoring stations for potential bleaching event.",
      "Deploy water sampling teams to confirm algal bloom species identification.",
      "Issue beach advisory if HAB (Harmful Algal Bloom) confirmed.",
      "Notify District Collector and State Disaster Management Authority.",
      "Prepare situation report for Ministry of Earth Sciences.",
      "Coordinate with Fisheries Department: ~20,400 fishing families may need advisory/support."
    ],
    "data_sources": [
      "NOAA ERDDAP (Sea Surface Temperature, Chlorophyll-a)",
      "Open-Meteo (Wind Speed, Weather)",
      "OpenAQ (Air Quality PM2.5)",
      "NASA EONET (Natural Events)",
      "Isolation Forest Anomaly Detection",
      "Holt-Winters Probabilistic Forecasting"
    ],
    "disclaimer": "This report is auto-generated by the Environmental Sentinel AI system. Economic estimates are based on statistical models and publicly available data. Verify with ground-truth observations before policy decisions."
  },
  "/api/incident/769": {
    "report_id": "IR-2026-0769",
    "generated_at": "2026-04-05T08:37:10.258735+00:00",
    "classification": "CRITICAL",
    "header": {
      "title": "INCIDENT REPORT \u2014 IR-2026-0769",
      "zone": "Mumbai Coast",
      "zone_id": "zone_mumbai",
      "region": "Arabian Sea",
      "coordinates": "19.076\u00b0N, 72.8777\u00b0E",
      "event_type": "Multi-Signal Anomaly at Mumbai Coast",
      "severity": "critical",
      "priority_score": 1.0,
      "alert_timestamp": "2026-04-05T06:33:28.828835+00:00"
    },
    "scoring_breakdown": {
      "magnitude_score": 1.0,
      "recency_score": 0.994,
      "trajectory_score": 1.0,
      "convergence_score": 0.9,
      "overall_priority": 1.0
    },
    "signals_involved": [
      "sst",
      "chlorophyll",
      "turbidity",
      "ph"
    ],
    "signal_analysis": [
      {
        "signal": "sst",
        "description": "Thermal stress disrupts fish migration patterns and coral health",
        "affected_sectors": [
          "fishing",
          "coral_reefs",
          "marine_biodiversity"
        ]
      },
      {
        "signal": "chlorophyll",
        "description": "Algal blooms cause oxygen depletion, fish kills, and beach closures",
        "affected_sectors": [
          "fishing",
          "tourism",
          "water_quality"
        ]
      },
      {
        "signal": "turbidity",
        "description": "High turbidity reduces visibility, smothers coral, disrupts feeding",
        "affected_sectors": [
          "fishing",
          "coral_reefs",
          "tourism"
        ]
      },
      {
        "signal": "ph",
        "description": "Ocean acidification threatens shellfish and coral ecosystems",
        "affected_sectors": [
          "coral_reefs",
          "shellfish",
          "marine_biodiversity"
        ]
      }
    ],
    "timeline": [
      {
        "timestamp": "2026-04-04T23:00:00+00:00",
        "event": "SST anomaly detected: 33.99 (expected 31.52, deviation 7.8%)",
        "signal": "sst",
        "severity": "medium"
      },
      {
        "timestamp": "2026-04-04T23:00:00+00:00",
        "event": "SST anomaly detected: 33.99 (expected 31.52, deviation 7.8%)",
        "signal": "sst",
        "severity": "medium"
      },
      {
        "timestamp": "2026-04-04T23:00:00+00:00",
        "event": "PH anomaly detected: 8.08 (expected 8.01, deviation 0.8%)",
        "signal": "ph",
        "severity": "high"
      },
      {
        "timestamp": "2026-04-04T23:00:00+00:00",
        "event": "PH anomaly detected: 8.08 (expected 8.01, deviation 0.8%)",
        "signal": "ph",
        "severity": "high"
      },
      {
        "timestamp": "2026-04-04T23:00:00+00:00",
        "event": "PH anomaly detected: 8.08 (expected 8.01, deviation 0.8%)",
        "signal": "ph",
        "severity": "high"
      },
      {
        "timestamp": "2026-04-04T23:00:00+00:00",
        "event": "PH anomaly detected: 8.08 (expected 8.02, deviation 0.7%)",
        "signal": "ph",
        "severity": "high"
      },
      {
        "timestamp": "2026-04-04T23:00:00+00:00",
        "event": "PH anomaly detected: 8.08 (expected 8.02, deviation 0.7%)",
        "signal": "ph",
        "severity": "high"
      },
      {
        "timestamp": "2026-04-04T23:00:00+00:00",
        "event": "PH anomaly detected: 8.08 (expected 8.02, deviation 0.7%)",
        "signal": "ph",
        "severity": "high"
      },
      {
        "timestamp": "2026-04-04T23:00:00+00:00",
        "event": "PH anomaly detected: 8.08 (expected 8.02, deviation 0.7%)",
        "signal": "ph",
        "severity": "high"
      },
      {
        "timestamp": "2026-04-04T23:00:00+00:00",
        "event": "PH anomaly detected: 8.08 (expected 8.02, deviation 0.7%)",
        "signal": "ph",
        "severity": "high"
      },
      {
        "timestamp": "2026-04-04T23:00:00+00:00",
        "event": "PH anomaly detected: 8.08 (expected 8.02, deviation 0.7%)",
        "signal": "ph",
        "severity": "high"
      },
      {
        "timestamp": "2026-04-04T23:00:00+00:00",
        "event": "PH anomaly detected: 8.08 (expected 8.02, deviation 0.6%)",
        "signal": "ph",
        "severity": "high"
      },
      {
        "timestamp": "2026-04-04T23:00:00+00:00",
        "event": "PH anomaly detected: 8.08 (expected 8.03, deviation 0.6%)",
        "signal": "ph",
        "severity": "high"
      },
      {
        "timestamp": "2026-04-04T23:00:00+00:00",
        "event": "PH anomaly detected: 8.08 (expected 8.03, deviation 0.5%)",
        "signal": "ph",
        "severity": "high"
      },
      {
        "timestamp": "2026-04-04T23:00:00+00:00",
        "event": "CHLOROPHYLL anomaly detected: 1.38 (expected 1.75, deviation 20.9%)",
        "signal": "chlorophyll",
        "severity": "high"
      }
    ],
    "economic_impact": {
      "total_impact_crore": 372.74,
      "fishing_impact_crore": 18.71,
      "shipping_impact_crore": 126.44,
      "tourism_impact_crore": 227.59,
      "currency": "INR",
      "unit": "crore (1 crore = 10 million)"
    },
    "social_impact": {
      "fishing_families_affected": 20400,
      "population_affected_lakh": 4.08,
      "key_industries_at_risk": [
        "Fishing",
        "Shipping (JNPT)",
        "Coastal Tourism",
        "Salt Pans"
      ],
      "protected_areas_at_risk": [
        "Thane Creek Flamingo Sanctuary"
      ]
    },
    "impact_summary": "The severe thermal stress and algal bloom event at Mumbai Coast has an estimated economic impact of \u20b9372.74 crore, potentially affecting 20,400 fishing families. Immediate advisory recommended.",
    "system_response": {
      "zone_sensitivity_current": 1.1976,
      "alert_suppressed": false,
      "feedback_received": null,
      "total_feedback_entries": 10,
      "adaptive_learning": "Memory Agent has processed feedback to adjust zone sensitivity"
    },
    "recommended_actions": [
      "Issue fishing advisory: elevated SST may alter fish migration and spawning patterns.",
      "Alert coral reef monitoring stations for potential bleaching event.",
      "Deploy water sampling teams to confirm algal bloom species identification.",
      "Issue beach advisory if HAB (Harmful Algal Bloom) confirmed.",
      "Notify District Collector and State Disaster Management Authority.",
      "Prepare situation report for Ministry of Earth Sciences.",
      "Coordinate with Fisheries Department: ~20,400 fishing families may need advisory/support."
    ],
    "data_sources": [
      "NOAA ERDDAP (Sea Surface Temperature, Chlorophyll-a)",
      "Open-Meteo (Wind Speed, Weather)",
      "OpenAQ (Air Quality PM2.5)",
      "NASA EONET (Natural Events)",
      "Isolation Forest Anomaly Detection",
      "Holt-Winters Probabilistic Forecasting"
    ],
    "disclaimer": "This report is auto-generated by the Environmental Sentinel AI system. Economic estimates are based on statistical models and publicly available data. Verify with ground-truth observations before policy decisions."
  },
  "/api/incident/777": {
    "report_id": "IR-2026-0777",
    "generated_at": "2026-04-05T08:37:10.267793+00:00",
    "classification": "CRITICAL",
    "header": {
      "title": "INCIDENT REPORT \u2014 IR-2026-0777",
      "zone": "Mumbai Coast",
      "zone_id": "zone_mumbai",
      "region": "Arabian Sea",
      "coordinates": "19.076\u00b0N, 72.8777\u00b0E",
      "event_type": "Multi-Signal Anomaly at Mumbai Coast",
      "severity": "critical",
      "priority_score": 1.0,
      "alert_timestamp": "2026-04-05T06:33:28.828835+00:00"
    },
    "scoring_breakdown": {
      "magnitude_score": 1.0,
      "recency_score": 0.96,
      "trajectory_score": 1.0,
      "convergence_score": 0.9,
      "overall_priority": 1.0
    },
    "signals_involved": [
      "sst",
      "turbidity",
      "chlorophyll",
      "ph"
    ],
    "signal_analysis": [
      {
        "signal": "sst",
        "description": "Thermal stress disrupts fish migration patterns and coral health",
        "affected_sectors": [
          "fishing",
          "coral_reefs",
          "marine_biodiversity"
        ]
      },
      {
        "signal": "turbidity",
        "description": "High turbidity reduces visibility, smothers coral, disrupts feeding",
        "affected_sectors": [
          "fishing",
          "coral_reefs",
          "tourism"
        ]
      },
      {
        "signal": "chlorophyll",
        "description": "Algal blooms cause oxygen depletion, fish kills, and beach closures",
        "affected_sectors": [
          "fishing",
          "tourism",
          "water_quality"
        ]
      },
      {
        "signal": "ph",
        "description": "Ocean acidification threatens shellfish and coral ecosystems",
        "affected_sectors": [
          "coral_reefs",
          "shellfish",
          "marine_biodiversity"
        ]
      }
    ],
    "timeline": [
      {
        "timestamp": "2026-04-04T23:00:00+00:00",
        "event": "SST anomaly detected: 33.99 (expected 31.52, deviation 7.8%)",
        "signal": "sst",
        "severity": "medium"
      },
      {
        "timestamp": "2026-04-04T23:00:00+00:00",
        "event": "SST anomaly detected: 33.99 (expected 31.52, deviation 7.8%)",
        "signal": "sst",
        "severity": "medium"
      },
      {
        "timestamp": "2026-04-04T23:00:00+00:00",
        "event": "PH anomaly detected: 8.08 (expected 8.01, deviation 0.8%)",
        "signal": "ph",
        "severity": "high"
      },
      {
        "timestamp": "2026-04-04T23:00:00+00:00",
        "event": "PH anomaly detected: 8.08 (expected 8.01, deviation 0.8%)",
        "signal": "ph",
        "severity": "high"
      },
      {
        "timestamp": "2026-04-04T23:00:00+00:00",
        "event": "PH anomaly detected: 8.08 (expected 8.01, deviation 0.8%)",
        "signal": "ph",
        "severity": "high"
      },
      {
        "timestamp": "2026-04-04T23:00:00+00:00",
        "event": "PH anomaly detected: 8.08 (expected 8.02, deviation 0.7%)",
        "signal": "ph",
        "severity": "high"
      },
      {
        "timestamp": "2026-04-04T23:00:00+00:00",
        "event": "PH anomaly detected: 8.08 (expected 8.02, deviation 0.7%)",
        "signal": "ph",
        "severity": "high"
      },
      {
        "timestamp": "2026-04-04T23:00:00+00:00",
        "event": "PH anomaly detected: 8.08 (expected 8.02, deviation 0.7%)",
        "signal": "ph",
        "severity": "high"
      },
      {
        "timestamp": "2026-04-04T23:00:00+00:00",
        "event": "PH anomaly detected: 8.08 (expected 8.02, deviation 0.7%)",
        "signal": "ph",
        "severity": "high"
      },
      {
        "timestamp": "2026-04-04T23:00:00+00:00",
        "event": "PH anomaly detected: 8.08 (expected 8.02, deviation 0.7%)",
        "signal": "ph",
        "severity": "high"
      },
      {
        "timestamp": "2026-04-04T23:00:00+00:00",
        "event": "PH anomaly detected: 8.08 (expected 8.02, deviation 0.7%)",
        "signal": "ph",
        "severity": "high"
      },
      {
        "timestamp": "2026-04-04T23:00:00+00:00",
        "event": "PH anomaly detected: 8.08 (expected 8.02, deviation 0.6%)",
        "signal": "ph",
        "severity": "high"
      },
      {
        "timestamp": "2026-04-04T23:00:00+00:00",
        "event": "PH anomaly detected: 8.08 (expected 8.03, deviation 0.6%)",
        "signal": "ph",
        "severity": "high"
      },
      {
        "timestamp": "2026-04-04T23:00:00+00:00",
        "event": "PH anomaly detected: 8.08 (expected 8.03, deviation 0.5%)",
        "signal": "ph",
        "severity": "high"
      },
      {
        "timestamp": "2026-04-04T23:00:00+00:00",
        "event": "CHLOROPHYLL anomaly detected: 1.38 (expected 1.75, deviation 20.9%)",
        "signal": "chlorophyll",
        "severity": "high"
      }
    ],
    "economic_impact": {
      "total_impact_crore": 372.74,
      "fishing_impact_crore": 18.71,
      "shipping_impact_crore": 126.44,
      "tourism_impact_crore": 227.59,
      "currency": "INR",
      "unit": "crore (1 crore = 10 million)"
    },
    "social_impact": {
      "fishing_families_affected": 20400,
      "population_affected_lakh": 4.08,
      "key_industries_at_risk": [
        "Fishing",
        "Shipping (JNPT)",
        "Coastal Tourism",
        "Salt Pans"
      ],
      "protected_areas_at_risk": [
        "Thane Creek Flamingo Sanctuary"
      ]
    },
    "impact_summary": "The severe thermal stress and high turbidity event at Mumbai Coast has an estimated economic impact of \u20b9372.74 crore, potentially affecting 20,400 fishing families. Immediate advisory recommended.",
    "system_response": {
      "zone_sensitivity_current": 1.1976,
      "alert_suppressed": false,
      "feedback_received": null,
      "total_feedback_entries": 10,
      "adaptive_learning": "Memory Agent has processed feedback to adjust zone sensitivity"
    },
    "recommended_actions": [
      "Issue fishing advisory: elevated SST may alter fish migration and spawning patterns.",
      "Alert coral reef monitoring stations for potential bleaching event.",
      "Deploy water sampling teams to confirm algal bloom species identification.",
      "Issue beach advisory if HAB (Harmful Algal Bloom) confirmed.",
      "Notify District Collector and State Disaster Management Authority.",
      "Prepare situation report for Ministry of Earth Sciences.",
      "Coordinate with Fisheries Department: ~20,400 fishing families may need advisory/support."
    ],
    "data_sources": [
      "NOAA ERDDAP (Sea Surface Temperature, Chlorophyll-a)",
      "Open-Meteo (Wind Speed, Weather)",
      "OpenAQ (Air Quality PM2.5)",
      "NASA EONET (Natural Events)",
      "Isolation Forest Anomaly Detection",
      "Holt-Winters Probabilistic Forecasting"
    ],
    "disclaimer": "This report is auto-generated by the Environmental Sentinel AI system. Economic estimates are based on statistical models and publicly available data. Verify with ground-truth observations before policy decisions."
  },
  "/api/incident/737": {
    "report_id": "IR-2026-0737",
    "generated_at": "2026-04-05T08:37:10.277547+00:00",
    "classification": "CRITICAL",
    "header": {
      "title": "INCIDENT REPORT \u2014 IR-2026-0737",
      "zone": "Mumbai Coast",
      "zone_id": "zone_mumbai",
      "region": "Arabian Sea",
      "coordinates": "19.076\u00b0N, 72.8777\u00b0E",
      "event_type": "Multi-Signal Anomaly at Mumbai Coast",
      "severity": "critical",
      "priority_score": 0.985,
      "alert_timestamp": "2026-04-04T23:00:00+00:00"
    },
    "scoring_breakdown": {
      "magnitude_score": 1.0,
      "recency_score": 1.0,
      "trajectory_score": 0.207,
      "convergence_score": 0.9,
      "overall_priority": 0.985
    },
    "signals_involved": [
      "turbidity",
      "ph",
      "sst",
      "chlorophyll"
    ],
    "signal_analysis": [
      {
        "signal": "turbidity",
        "description": "High turbidity reduces visibility, smothers coral, disrupts feeding",
        "affected_sectors": [
          "fishing",
          "coral_reefs",
          "tourism"
        ]
      },
      {
        "signal": "ph",
        "description": "Ocean acidification threatens shellfish and coral ecosystems",
        "affected_sectors": [
          "coral_reefs",
          "shellfish",
          "marine_biodiversity"
        ]
      },
      {
        "signal": "sst",
        "description": "Thermal stress disrupts fish migration patterns and coral health",
        "affected_sectors": [
          "fishing",
          "coral_reefs",
          "marine_biodiversity"
        ]
      },
      {
        "signal": "chlorophyll",
        "description": "Algal blooms cause oxygen depletion, fish kills, and beach closures",
        "affected_sectors": [
          "fishing",
          "tourism",
          "water_quality"
        ]
      }
    ],
    "timeline": [
      {
        "timestamp": "2026-04-04T23:00:00+00:00",
        "event": "SST anomaly detected: 33.99 (expected 31.52, deviation 7.8%)",
        "signal": "sst",
        "severity": "medium"
      },
      {
        "timestamp": "2026-04-04T23:00:00+00:00",
        "event": "SST anomaly detected: 33.99 (expected 31.52, deviation 7.8%)",
        "signal": "sst",
        "severity": "medium"
      },
      {
        "timestamp": "2026-04-04T23:00:00+00:00",
        "event": "PH anomaly detected: 8.08 (expected 8.01, deviation 0.8%)",
        "signal": "ph",
        "severity": "high"
      },
      {
        "timestamp": "2026-04-04T23:00:00+00:00",
        "event": "PH anomaly detected: 8.08 (expected 8.01, deviation 0.8%)",
        "signal": "ph",
        "severity": "high"
      },
      {
        "timestamp": "2026-04-04T23:00:00+00:00",
        "event": "PH anomaly detected: 8.08 (expected 8.01, deviation 0.8%)",
        "signal": "ph",
        "severity": "high"
      },
      {
        "timestamp": "2026-04-04T23:00:00+00:00",
        "event": "PH anomaly detected: 8.08 (expected 8.02, deviation 0.7%)",
        "signal": "ph",
        "severity": "high"
      },
      {
        "timestamp": "2026-04-04T23:00:00+00:00",
        "event": "PH anomaly detected: 8.08 (expected 8.02, deviation 0.7%)",
        "signal": "ph",
        "severity": "high"
      },
      {
        "timestamp": "2026-04-04T23:00:00+00:00",
        "event": "PH anomaly detected: 8.08 (expected 8.02, deviation 0.7%)",
        "signal": "ph",
        "severity": "high"
      },
      {
        "timestamp": "2026-04-04T23:00:00+00:00",
        "event": "PH anomaly detected: 8.08 (expected 8.02, deviation 0.7%)",
        "signal": "ph",
        "severity": "high"
      },
      {
        "timestamp": "2026-04-04T23:00:00+00:00",
        "event": "PH anomaly detected: 8.08 (expected 8.02, deviation 0.7%)",
        "signal": "ph",
        "severity": "high"
      },
      {
        "timestamp": "2026-04-04T23:00:00+00:00",
        "event": "PH anomaly detected: 8.08 (expected 8.02, deviation 0.7%)",
        "signal": "ph",
        "severity": "high"
      },
      {
        "timestamp": "2026-04-04T23:00:00+00:00",
        "event": "PH anomaly detected: 8.08 (expected 8.02, deviation 0.6%)",
        "signal": "ph",
        "severity": "high"
      },
      {
        "timestamp": "2026-04-04T23:00:00+00:00",
        "event": "PH anomaly detected: 8.08 (expected 8.03, deviation 0.6%)",
        "signal": "ph",
        "severity": "high"
      },
      {
        "timestamp": "2026-04-04T23:00:00+00:00",
        "event": "PH anomaly detected: 8.08 (expected 8.03, deviation 0.5%)",
        "signal": "ph",
        "severity": "high"
      },
      {
        "timestamp": "2026-04-04T23:00:00+00:00",
        "event": "CHLOROPHYLL anomaly detected: 1.38 (expected 1.75, deviation 20.9%)",
        "signal": "chlorophyll",
        "severity": "high"
      }
    ],
    "economic_impact": {
      "total_impact_crore": 367.14,
      "fishing_impact_crore": 18.43,
      "shipping_impact_crore": 124.54,
      "tourism_impact_crore": 224.17,
      "currency": "INR",
      "unit": "crore (1 crore = 10 million)"
    },
    "social_impact": {
      "fishing_families_affected": 20094,
      "population_affected_lakh": 4.02,
      "key_industries_at_risk": [
        "Fishing",
        "Shipping (JNPT)",
        "Coastal Tourism",
        "Salt Pans"
      ],
      "protected_areas_at_risk": [
        "Thane Creek Flamingo Sanctuary"
      ]
    },
    "impact_summary": "The severe high turbidity and acidification event at Mumbai Coast has an estimated economic impact of \u20b9367.14 crore, potentially affecting 20,094 fishing families. Immediate advisory recommended.",
    "system_response": {
      "zone_sensitivity_current": 1.1976,
      "alert_suppressed": false,
      "feedback_received": null,
      "total_feedback_entries": 10,
      "adaptive_learning": "Memory Agent has processed feedback to adjust zone sensitivity"
    },
    "recommended_actions": [
      "Issue fishing advisory: elevated SST may alter fish migration and spawning patterns.",
      "Alert coral reef monitoring stations for potential bleaching event.",
      "Deploy water sampling teams to confirm algal bloom species identification.",
      "Issue beach advisory if HAB (Harmful Algal Bloom) confirmed.",
      "Notify District Collector and State Disaster Management Authority.",
      "Prepare situation report for Ministry of Earth Sciences.",
      "Coordinate with Fisheries Department: ~20,094 fishing families may need advisory/support."
    ],
    "data_sources": [
      "NOAA ERDDAP (Sea Surface Temperature, Chlorophyll-a)",
      "Open-Meteo (Wind Speed, Weather)",
      "OpenAQ (Air Quality PM2.5)",
      "NASA EONET (Natural Events)",
      "Isolation Forest Anomaly Detection",
      "Holt-Winters Probabilistic Forecasting"
    ],
    "disclaimer": "This report is auto-generated by the Environmental Sentinel AI system. Economic estimates are based on statistical models and publicly available data. Verify with ground-truth observations before policy decisions."
  }
};
