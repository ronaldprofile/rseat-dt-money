const API_URL = (process.env.API_URL ?? "http://localhost:3333").replace(/\/$/, "");
export class ApiError extends Error {
    status;
    constructor(status, message) {
        super(message);
        this.status = status;
    }
}
async function request(method, path, options = {}) {
    const url = new URL(API_URL + path);
    for (const [key, value] of Object.entries(options.query ?? {})) {
        if (value !== undefined)
            url.searchParams.set(key, value);
    }
    let response;
    try {
        response = await fetch(url, {
            method,
            headers: options.body
                ? { "Content-Type": "application/json" }
                : undefined,
            body: options.body ? JSON.stringify(options.body) : undefined
        });
    }
    catch {
        throw new ApiError(0, `Could not reach the API at ${API_URL}. Is it running?`);
    }
    if (response.status === 204)
        return undefined;
    const text = await response.text();
    const data = text ? JSON.parse(text) : undefined;
    if (!response.ok) {
        throw new ApiError(response.status, data?.message ?? `Request failed with status ${response.status}`);
    }
    return data;
}
export const api = {
    listTransactions: (query) => request("GET", "/transactions", { query }),
    listGoals: () => request("GET", "/goals")
};
