#!/usr/bin/env node

import { ZerodhaMCPServer } from './mcp-server.js';

async function main() {
  try {
    const server = new ZerodhaMCPServer();
    await server.start();
  } catch (error) {
    console.error('Failed to start MCP server:', error);
    process.exit(1);
  }
}

main(); 