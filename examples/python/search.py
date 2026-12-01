"""Search job listings with the ScrapeBadger Google Jobs Scraper API.

`mode=serp` returns public listings from employers and job boards, about 10 per page. To
get the next page, send `pagination.next` back as `next_page_token` with the same `q`
and `gl`.

Run:  SCRAPEBADGER_API_KEY=your_key python examples/python/search.py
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
        "q": "data analyst",
        "location": "Chicago",
        "gl": "us",
        "mode": "serp",
    },
    timeout=120,
)
response.raise_for_status()
print(json.dumps(response.json(), indent=2, ensure_ascii=False))
