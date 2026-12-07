#!/usr/bin/env bash
# Run kalshi-scraper synchronously and get the dataset items back. Needs APIFY_TOKEN.
curl -s -X POST "https://api.apify.com/v2/acts/kamerozkan~kalshi-scraper/run-sync-get-dataset-items" \
  -H "Authorization: Bearer $APIFY_TOKEN" \
  -H "Content-Type: application/json" \
  -d '{"mode": "events", "status": "open", "sortBy": "volume24h", "excludeMultivariate": true, "includeOrderbook": false, "maxMarkets": 20}'
