#!/usr/bin/env bash
# Search jobs in another country and language with the ScrapeBadger Google Jobs Scraper API.
# Google lists jobs from the `gl` country, so this finds waiter jobs in Spain without a
# place in the query. `hl` sets the language of the listing fields.
# Run:  SCRAPEBADGER_API_KEY=your_key bash examples/curl/search-spain.sh
# Docs: https://docs.scrapebadger.com/api-reference/google/google-jobs/search-google-jobs

curl -sS --max-time 120 -G "https://scrapebadger.com/v1/google/jobs/search" \
  -H "X-API-Key: $SCRAPEBADGER_API_KEY" \
  --data-urlencode 'q=camarero' \
  --data-urlencode 'gl=es' \
  --data-urlencode 'hl=es' \
  --data-urlencode 'mode=serp'
