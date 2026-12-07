// Run kalshi-scraper on Apify and print the results. npm install apify-client
import { ApifyClient } from 'apify-client';

const client = new ApifyClient({ token: process.env.APIFY_TOKEN });
const input = {
  "mode": "events",
  "status": "open",
  "sortBy": "volume24h",
  "excludeMultivariate": true,
  "includeOrderbook": false,
  "maxMarkets": 20
};
const run = await client.actor('kamerozkan/kalshi-scraper').call(input);
const { items } = await client.dataset(run.defaultDatasetId).listItems();
console.log(items);
