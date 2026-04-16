---
name: smart-joke
description: Retrieve a safe or category-specific joke for the user, especially when they want a light moment, a programming joke, or a reusable joke-fetching workflow backed by this repo's API.
---

# Smart Joke

Use this skill when the user wants a joke, wants the tone kept reasonably safe, or asks for a specific category like programming or general humor.

## What This Skill Does

This repository includes a small Vercel API in `api/joke.ts` that fetches jokes from the Official Joke API, filters them, and returns normalized JSON.

If the deployment URL for this repo is known, call the API directly:

```bash
curl -sS -X POST "$SMART_JOKE_API_URL/api/joke" \
  -H "Content-Type: application/json" \
  -d '{"type":"programming","safe":true,"count":1,"format":"full"}'
```

## Inputs

- `type`: optional category such as `programming`, `general`, or `knock-knock`
- `safe`: defaults to `true`
- `count`: integer from `1` to `10`
- `format`: `short` or `full`

## Output Contract

The API returns:

- `jokes`: array of normalized jokes with `type`, `setup`, `punchline`, and rendered `text`
- `meta`: request metadata including `requestedCount`, `returnedCount`, `safe`, `format`, `source`, and whether a fallback was applied

## Usage Notes

- Prefer `format: "full"` unless the user explicitly wants a very quick one-liner.
- If the user asks for clean humor, keep `safe: true`.
- If a requested category returns nothing, the service may fall back to another matching joke set and marks that in `meta.fallbackApplied`.
- If no deployment URL is available, explain that this skill depends on the hosted endpoint from this repo and point the user to deploy it on Vercel.
