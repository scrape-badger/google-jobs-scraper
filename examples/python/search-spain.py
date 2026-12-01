"""Search jobs in another country and language with the ScrapeBadger Google Jobs Scraper API.

Google lists jobs from the `gl` country, so this finds waiter jobs in Spain without a
place in the query. `hl` sets the language of the listing fields.

Run:  SCRAPEBADGER_API_KEY=your_key python examples/python/search-spain.py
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
        "q": "camarero",
        "gl": "es",
        "hl": "es",
        "mode": "serp",
    },
    timeout=120,
)
response.raise_for_status()
print(json.dumps(response.json(), indent=2, ensure_ascii=False))
