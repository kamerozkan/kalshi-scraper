# Kalshi Scraper - Prediction Market Odds, Volume and Alerts

Scrape Kalshi prediction markets, live implied probabilities, yes/no bid-ask prices, 24h volume, open interest, orderbook depth and change alerts. Filter by keyword, category, series or market ticker. Official public JSON API, no login, fast MCP-ready output.

**[Run it on Apify Store](https://apify.com/kamerozkan/kalshi-scraper)**: no servers, no proxies to manage, results as JSON, CSV or Excel, or straight into your app through the API.

## Why use it

- Runs in the cloud on [Apify](https://apify.com/kamerozkan/kalshi-scraper); start it from the browser, the API, a schedule, or tools like Make, n8n and Zapier.
- Pay only for results. The current price and plan discounts are always on the [Store page](https://apify.com/kamerozkan/kalshi-scraper).
- Cap the cost of any run with the maximum cost per run setting.

## Quick start

1. Open the [Actor page](https://apify.com/kamerozkan/kalshi-scraper) and click **Try for free**.
2. Paste an input like the one below and click **Start**.
3. Download the dataset or read it over the API.

```json
{
  "mode": "events",
  "status": "open",
  "sortBy": "volume24h",
  "excludeMultivariate": true,
  "includeOrderbook": false,
  "maxMarkets": 20
}
```

## Use it from code

Python ([examples/python_example.py](examples/python_example.py)), Node.js ([examples/node_example.js](examples/node_example.js)) and cURL ([examples/curl.sh](examples/curl.sh)) examples are in the `examples` folder. All of them need an [Apify API token](https://console.apify.com/settings/integrations).

## Use in n8n & Make

- **n8n:** Import [integrations/n8n-workflow.json](integrations/n8n-workflow.json) directly into your n8n workspace, set your `APIFY_TOKEN` environment variable (or Bearer token header), and click **Execute Workflow**.
- **Make / Zapier:** Call the Apify **Run an Actor** module with Actor ID `kamerozkan/kalshi-scraper` and the JSON input above, or POST to `https://api.apify.com/v2/acts/kamerozkan~kalshi-scraper/run-sync-get-dataset-items`.

## Use with AI Agents (Apify MCP)

This Actor works with Claude Desktop, Cursor, Windsurf and any MCP-compatible AI agent through the official [Apify MCP Server](https://mcp.apify.com). Copy [integrations/mcp-config.json](integrations/mcp-config.json) into your MCP client configuration and replace `YOUR_APIFY_TOKEN` with your token.

## Sample output

Real rows from a recent run, with any contact details masked. Full sample: [sample-output.json](sample-output.json).

```json
[
  {
    "ticker": "KXPNP-32-27JAN01",
    "eventTicker": "KXPNP-32",
    "seriesTicker": "KXPNP",
    "category": "Science and Technology",
    "eventTitle": "When will P vs NP be resolved?",
    "title": "Will P vs NP be resolved before 2027?",
    "yesSubTitle": "Before 2027",
    "noSubTitle": "Before 2027",
    "status": "active",
    "marketType": "binary",
    "impliedProbabilityPct": 4.5,
    "lastPrice": 0.05,
    "previousPrice": 0.05,
    "priceChange24h": 0,
    "yesBid": 0.04,
    "yesAsk": 0.05,
    "noBid": 0.95,
    "noAsk": 0.96,
    "spread": 0.01,
    "volume": 379934.39,
    "volume24h": 11852.82,
    "openInterest": 128175.95,
    "openTime": "2026-09-12T22:00:00Z",
    "closeTime": "2027-01-07T15:00:00Z",
    "expectedExpirationTime": "2027-01-07T15:00:00Z",
    "result": null,
    "marketUrl": "https://kalshi.com/markets/kxpnp",
    "scrapedAt": "2026-12-07T17:14:29.656329+00:00",
    "rulesPrimary": "If P versus NP Problem in its official Clay Mathematics Institute formulation is resolved in or before Dec 31, 2026 and that resolution has not been retracted, withdrawn, repudiated, or rescinded prior to the Expiration time, then the market resolves to Yes."
  }
]
```

## Support

Found a problem or need a field? Open an issue on the [Actor's Issues tab](https://apify.com/kamerozkan/kalshi-scraper/issues) and include your run link.

---
This repository holds usage examples and sample data. The Actor itself runs on Apify.
