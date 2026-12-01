// Search jobs posted this week with the ScrapeBadger Google Jobs Scraper API.
//
// Run:  SCRAPEBADGER_API_KEY=your_key node examples/nodejs/search-recent.mjs  (Node.js 18+)
// Docs: https://docs.scrapebadger.com/api-reference/google/google-jobs/search-google-jobs

const params = new URLSearchParams({
  q: 'registered nurse',
  location: 'London',
  gl: 'gb',
  date_posted: 'week',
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
