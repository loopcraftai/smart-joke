export type JokeFormat = "short" | "full";

export type JokeInput = {
  type?: string;
  safe: boolean;
  count: number;
  format: JokeFormat;
};

export type Joke = {
  id?: number;
  setup: string;
  punchline: string;
  type: string;
};

export type RenderedJoke = Joke & {
  text: string;
};

export type JokeOutput = {
  jokes: RenderedJoke[];
  meta: {
    requestedCount: number;
    returnedCount: number;
    safe: boolean;
    format: JokeFormat;
    type?: string;
    source: string;
    fallbackApplied: boolean;
  };
};
