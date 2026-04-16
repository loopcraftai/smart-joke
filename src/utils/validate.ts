import { JokeInput } from "../types/joke";

const MAX_COUNT = 10;

function asObject(body: unknown): Record<string, unknown> {
  if (body && typeof body === "object" && !Array.isArray(body)) {
    return body as Record<string, unknown>;
  }

  throw new Error("Request body must be a JSON object.");
}

export function validateJokeInput(body: unknown): JokeInput {
  const input = asObject(body);

  const rawType = input.type;
  const rawSafe = input.safe;
  const rawCount = input.count;
  const rawFormat = input.format;

  const type =
    typeof rawType === "string" && rawType.trim().length > 0
      ? rawType.trim().toLowerCase()
      : undefined;

  if (rawSafe !== undefined && typeof rawSafe !== "boolean") {
    throw new Error("`safe` must be a boolean.");
  }

  const safe = rawSafe !== false;

  let count = 1;
  if (rawCount !== undefined) {
    if (typeof rawCount !== "number") {
      throw new Error("`count` must be an integer.");
    }

    if (!Number.isInteger(rawCount)) {
      throw new Error("`count` must be an integer.");
    }

    if (rawCount < 1 || rawCount > MAX_COUNT) {
      throw new Error("`count` must be between 1 and 10.");
    }

    count = rawCount;
  }

  if (rawFormat !== undefined && rawFormat !== "short" && rawFormat !== "full") {
    throw new Error("`format` must be either `short` or `full`.");
  }

  return {
    type,
    safe,
    count,
    format: rawFormat === "short" ? "short" : "full",
  };
}
