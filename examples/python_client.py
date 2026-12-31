import os
import json
import urllib.request

APIFY_TOKEN = os.environ.get("APIFY_TOKEN")

ACTORS = {
    "multi_ats_jobs": "cherished_denizen~multi-ats-jobs-scraper",
    "enterprise_ats_jobs": "cherished_denizen~enterprise-ats-jobs-scraper",
    "remote_tech_jobs": "cherished_denizen~remote-tech-jobs-aggregator",
    "us_data_breaches": "cherished_denizen~us-data-breach-intel-domain-resolver",
    "preopening_hospitality": "cherished_denizen~preopening-hospitality-liquor-leads",
}

def run_actor_sync(actor_key: str, payload: dict) -> list:
    if not APIFY_TOKEN:
        raise RuntimeError("Set APIFY_TOKEN locally before running an Actor.")
    actor_id = ACTORS[actor_key]
    url = f"https://api.apify.com/v2/acts/{actor_id}/run-sync-get-dataset-items"
    data = json.dumps(payload).encode("utf-8")
    req = urllib.request.Request(url, data=data, headers={"Content-Type": "application/json", "Authorization": f"Bearer {APIFY_TOKEN}"}, method="POST")
    with urllib.request.urlopen(req, timeout=120) as resp:
        return json.loads(resp.read().decode("utf-8"))

if __name__ == "__main__":
    items = run_actor_sync("us_data_breaches", {"states": ["CA"], "maxRecords": 5, "resolveDomains": False})
    print(f"Fetched {len(items)} records")
    print(json.dumps(items[:2], indent=2))
