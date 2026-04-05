import urllib.request
import json
import os

BASE_URL = "http://127.0.0.1:8000"
OUTPUT_FILE = r"C:\Users\admin\Documents\Airavat 3.0 Online\project-vercel-version\mock_data.js"

mock_data = {}

def fetch_json(endpoint):
    url = f"{BASE_URL}{endpoint}"
    print(f"Fetching {url}...")
    try:
        req = urllib.request.Request(url, headers={'User-Agent': 'Mozilla/5.0'})
        with urllib.request.urlopen(req) as response:
            return json.loads(response.read().decode())
    except Exception as e:
        print(f"Error fetching {endpoint}: {e}")
        return None

# Global endpoints
endpoints = [
    "/api/system/health",
    "/api/zones",
    "/api/alerts?limit=5",
    "/api/alerts?limit=50&include_suppressed=true",
    "/api/briefing",
    "/api/agent-logs?limit=50"
]

for ep in endpoints:
    data = fetch_json(ep)
    if data:
        mock_data[ep] = data

# Zone specific endpoints
if "/api/zones" in mock_data:
    for z in mock_data["/api/zones"]:
        zid = z["id"]
        zone_eps = [
            f"/api/zones/{zid}",
            f"/api/zones/{zid}/readings?limit=24",
            f"/api/rootcause/{zid}",
            f"/api/cascade?source_zone={zid}",
            f"/api/impact/{zid}?severity=0.5&duration_days=7",
            f"/api/time-to-risk/{zid}",
            f"/api/memory/{zid}",
            f"/api/forecast/{zid}?signal=sst&horizon=48"
        ]
        for ep in zone_eps:
            data = fetch_json(ep)
            if data:
                mock_data[ep] = data

# Mocking incident reports for the first few alerts
if "/api/alerts?limit=5" in mock_data:
    alerts = mock_data["/api/alerts?limit=5"].get("alerts", [])
    for a in alerts[:5]:
        aid = a["id"]
        ep = f"/api/incident/{aid}"
        data = fetch_json(ep)
        if data:
            mock_data[ep] = data

js_content = f"window.MOCK_DATA = {json.dumps(mock_data, indent=2)};\n"

with open(OUTPUT_FILE, "w", encoding="utf-8") as f:
    f.write(js_content)

print(f"Successfully wrote mock_data.js ({len(mock_data)} routes simulated)")
