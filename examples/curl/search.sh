#!/usr/bin/env bash
# Search job listings with the ScrapeBadger Google Jobs Scraper API.
# `mode=serp` returns public listings from employers and job boards, about 10 per page.
# To get the next page, send `pagination.next` back as `next_page_token` with the same
# `q` and `gl`.
# Run:  SCRAPEBADGER_API_KEY=your_key bash examples/curl/search.sh
# Docs: https://docs.scrapebadger.com/api-reference/google/google-jobs/search-google-jobs

curl -sS --max-time 120 -G "https://scrapebadger.com/v1/google/jobs/search" \
  -H "X-API-Key: $SCRAPEBADGER_API_KEY" \
  --data-urlencode 'q=data analyst' \
  --data-urlencode 'location=Chicago' \
  --data-urlencode 'gl=us' \
  --data-urlencode 'mode=serp'
