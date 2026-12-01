"""Search jobs posted this week with the ScrapeBadger Google Jobs Scraper API.

Run:  SCRAPEBADGER_API_KEY=your_key python examples/python/search-recent.py
Docs: https://docs.scrapebadger.com/api-reference/google/google-jobs/search-google-jobs
"""

import json
import os

import requests

API_KEY = os.environ["SCRAPEBADGER_API_KEY"]

response = requests.get(
    "https://scrapebadger.com/v1/google/jobs/search",
    headers={"X-API-Key": API_KEY},
    params={
        "q": "registered nurse",
        "location": "London",
        "gl": "gb",
        "date_posted": "week",
        "mode": "serp",
    },
    timeout=120,
)
response.raise_for_status()
print(json.dumps(response.json(), indent=2, ensure_ascii=False))
