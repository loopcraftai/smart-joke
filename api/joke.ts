import { getJoke } from "../src/services/jokeService";
import { validateJokeInput } from "../src/utils/validate";

type ApiRequest = {
  method?: string;
  body?: unknown;
};

type ApiResponse = {
  setHeader(name: string, value: string): void;
  status(code: number): {
    json(body: unknown): unknown;
  };
};

export default async function handler(req: ApiRequest, res: ApiResponse) {
  if (req.method !== "POST") {
    res.setHeader("Allow", "POST");
    return res.status(405).json({ error: "Method not allowed. Use POST." });
  }

  try {
    const input = validateJokeInput(req.body);
    const result = await getJoke(input);

    return res.status(200).json(result);
  } catch (err: unknown) {
    const message = err instanceof Error ? err.message : "Invalid request";
    const statusCode = message.startsWith("Upstream joke provider failed") ? 502 : 400;

    return res.status(statusCode).json({
      error: message,
    });
  }
}
