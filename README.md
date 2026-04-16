# smart-joke

`smart-joke` is a small TypeScript/Vercel project that exposes a joke endpoint and packages the repo as a reusable `skills.sh` skill.

## What is included

- `api/joke.ts`: Vercel serverless function entrypoint
- `src/services/jokeService.ts`: fetches and filters jokes
- `src/utils/validate.ts`: validates incoming request bodies
- `skill.json`: supplemental API-style manifest
- `SKILL.md`: `skills.sh`-compatible skill definition

## Local development

Install dependencies and run your preferred Vercel workflow:

```bash
npm install
npm run build
```

## Deploy

Deploy the repo to Vercel and update `skill.json` with your real production URL:

```bash
https://YOUR-DEPLOYMENT.vercel.app/api/joke
```

## skills.sh compatibility

This repo is compatible with `skills.sh` because it includes a root `SKILL.md` with valid frontmatter. Users can install it from a git URL or GitHub repo, for example:

```bash
npx skills add <owner>/<repo>
```

The skill itself assumes the hosted API URL is available to the agent as `SMART_JOKE_API_URL` or otherwise documented in the repo instructions.
