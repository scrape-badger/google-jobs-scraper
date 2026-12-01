#!/usr/bin/env bash
# Search jobs posted this week with the ScrapeBadger Google Jobs Scraper API.
# Run:  SCRAPEBADGER_API_KEY=your_key bash examples/curl/search-recent.sh
# Docs: https://docs.scrapebadger.com/api-reference/google/google-jobs/search-google-jobs

curl -sS --max-time 120 -G "https://scrapebadger.com/v1/google/jobs/search" \
  -H "X-API-Key: $SCRAPEBADGER_API_KEY" \
  --data-urlencode 'q=registered nurse' \
  --data-urlencode 'location=London' \
  --data-urlencode 'gl=gb' \
  --data-urlencode 'date_posted=week' \
  --data-urlencode 'mode=serp'
