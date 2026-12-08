import type { MonthlyGoals, Transaction } from "@dt-money/shared";

const API_URL = (process.env.API_URL ?? "http://localhost:3333").replace(
  /\/$/,
  ""
);

type Query = Record<string, string | undefined>;

export class ApiError extends Error {
  constructor(
    public status: number,
    message: string
  ) {
    super(message);
  }
}

export type { Transaction };

async function request<T>(
  method: string,
  path: string,
  options: { query?: Query; body?: unknown } = {}
): Promise<T> {
  const url = new URL(API_URL + path);
  for (const [key, value] of Object.entries(options.query ?? {})) {
    if (value !== undefined) url.searchParams.set(key, value);
  }

  let response: Response;
  try {
    response = await fetch(url, {
      method,
      headers: options.body
        ? { "Content-Type": "application/json" }
        : undefined,
      body: options.body ? JSON.stringify(options.body) : undefined
    });
  } catch {
    throw new ApiError(
      0,
      `Could not reach the API at ${API_URL}. Is it running?`
    );
  }

  if (response.status === 204) return undefined as T;

  const text = await response.text();
  const data = text ? JSON.parse(text) : undefined;

  if (!response.ok) {
    throw new ApiError(
      response.status,
      data?.message ?? `Request failed with status ${response.status}`
    );
  }

  return data as T;
}

export const api = {
  listTransactions: (query: Query) =>
    request<Transaction[]>("GET", "/transactions", { query }),
  listGoals: () => request<MonthlyGoals[]>("GET", "/goals")
};
