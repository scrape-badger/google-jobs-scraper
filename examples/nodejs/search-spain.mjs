// Search jobs in another country and language with the ScrapeBadger Google Jobs Scraper API.
//
// Google lists jobs from the `gl` country, so this finds waiter jobs in Spain without a
// place in the query. `hl` sets the language of the listing fields.
//
// Run:  SCRAPEBADGER_API_KEY=your_key node examples/nodejs/search-spain.mjs  (Node.js 18+)
// Docs: https://docs.scrapebadger.com/api-reference/google/google-jobs/search-google-jobs

const params = new URLSearchParams({
  q: 'camarero',
  gl: 'es',
  hl: 'es',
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
