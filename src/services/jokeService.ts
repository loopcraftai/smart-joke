import { JokeInput, Joke, JokeOutput, RenderedJoke } from "../types/joke";

const API_URL = "https://official-joke-api.appspot.com/jokes/ten";
const SAFE_BLOCKLIST = ["sex", "sexy", "nude", "nsfw", "suicide", "kill"];

function normalizeJoke(joke: Joke): Joke {
  return {
    id: joke.id,
    type: joke.type.trim().toLowerCase(),
    setup: joke.setup.trim(),
    punchline: joke.punchline.trim(),
  };
}

function isSafeJoke(joke: Joke): boolean {
  const haystack = `${joke.setup} ${joke.punchline}`.toLowerCase();
  return !SAFE_BLOCKLIST.some((term) => haystack.includes(term));
}

function shuffle<T>(items: T[]): T[] {
  const copy = [...items];

  for (let index = copy.length - 1; index > 0; index -= 1) {
    const swapIndex = Math.floor(Math.random() * (index + 1));
    [copy[index], copy[swapIndex]] = [copy[swapIndex], copy[index]];
  }

  return copy;
}

function renderJoke(joke: Joke, format: JokeInput["format"]): RenderedJoke {
  return {
    ...joke,
    text: format === "short" ? joke.punchline : `${joke.setup} ${joke.punchline}`.trim(),
  };
}

export async function getJoke(input: JokeInput): Promise<JokeOutput> {
  const res = await fetch(API_URL);

  if (!res.ok) {
    throw new Error(`Upstream joke provider failed with status ${res.status}.`);
  }

  const jokes = ((await res.json()) as Joke[]).map(normalizeJoke);

  let filtered = jokes;
  let fallbackApplied = false;

  if (input.type) {
    filtered = filtered.filter((joke) => joke.type === input.type);
  }

  if (input.safe) {
    filtered = filtered.filter(isSafeJoke);
  }

  if (filtered.length === 0 && input.type) {
    fallbackApplied = true;
    filtered = input.safe ? jokes.filter(isSafeJoke) : jokes;
  }

  if (filtered.length === 0) {
    fallbackApplied = true;
    filtered = jokes;
  }

  const selected = shuffle(filtered)
    .slice(0, input.count)
    .map((joke) => renderJoke(joke, input.format));

  return {
    jokes: selected,
    meta: {
      requestedCount: input.count,
      returnedCount: selected.length,
      safe: input.safe,
      format: input.format,
      type: input.type,
      source: API_URL,
      fallbackApplied,
    },
  };
}
