import type { McpServer } from "@modelcontextprotocol/server";
import { z } from "zod";
import { api } from "../api.js";
import { fail, ok } from "./result.js";

export function registerTransactionTools(server: McpServer) {
  server.registerTool(
    "list_transactions",
    {
      title: "List transactions",
      description:
        "Lists transactions (incomes and outcomes). Each outcome includes its paymentStatus (paid, partial or unpaid) and the remaining amount. Prices are in BRL.",

      inputSchema: z.object({
        q: z
          .string()
          .optional()
          .describe("Case-insensitive text to search in the description"),
        type: z.enum(["all", "income", "outcome"]).default("all"),
        sort: z
          .enum(["date-desc", "price-desc", "price-asc"])
          .default("date-desc")
      }),
      annotations: { readOnlyHint: true }
    },
    async query => {
      try {
        return ok(await api.listTransactions(query));
      } catch (error) {
        return fail(error);
      }
    }
  );
}
