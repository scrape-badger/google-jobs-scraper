// Search job listings with the ScrapeBadger Google Jobs Scraper API.
//
// `mode=serp` returns public listings from employers and job boards, about 10 per page.
// To get the next page, send `pagination.next` back as `next_page_token` with the same
// `q` and `gl`.
//
// Run:  SCRAPEBADGER_API_KEY=your_key node examples/nodejs/search.mjs  (Node.js 18+)
// Docs: https://docs.scrapebadger.com/api-reference/google/google-jobs/search-google-jobs

const params = new URLSearchParams({
  q: 'data analyst',
  location: 'Chicago',
  gl: 'us',
  mode: 'serp',
});

const response = await fetch(`https://scrapebadger.com/v1/google/jobs/search?${params}`, {
  headers: { 'X-API-Key': process.env.SCRAPEBADGER_API_KEY },
  signal: AbortSignal.timeout(120000),
});
if (!response.ok) {
  throw new Error(`HTTP ${response.status}: ${await response.text()}`);
}
console.log(JSON.stringify(await response.json(), null, 2));
