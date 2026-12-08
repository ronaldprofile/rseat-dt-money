#!/usr/bin/env node
import { McpServer } from "@modelcontextprotocol/server";
import { serveStdio } from "@modelcontextprotocol/server/stdio";
import { registerTransactionTools } from "./tools/transactions.js";
import { registerGoalTools } from "./tools/goals.js";
function createMcpServer() {
    const server = new McpServer({
        name: "dt-money-mcp",
        version: "1.0.0"
    });
    registerTransactionTools(server);
    registerGoalTools(server);
    return server;
}
serveStdio(createMcpServer);
