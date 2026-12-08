import { McpServer } from "@modelcontextprotocol/server";
import { fail, ok } from "./result.js";
import { api } from "../api.js";

export function registerGoalTools(server: McpServer) {
  server.registerTool(
    "list_goals",
    {
      title: "List goals",
      description: "Lists monthly goals. Each goal includes its target amount."
    },
    async () => {
      try {
        return ok(await api.listGoals());
      } catch (error) {
        return fail(error);
      }
    }
  );
}
