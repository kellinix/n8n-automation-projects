# Connect Codex CLI to local n8n

Use a running local n8n instance with instance-level MCP and workflow-creation tools available. This tutorial uses Windows PowerShell and localhost. See the official [Codex MCP reference](https://developers.openai.com/codex/mcp) and [n8n MCP documentation](https://docs.n8n.io/connect/connect-to-n8n-mcp-server/) for version-specific options.

1. Install Codex CLI if needed: `npm install -g @openai/codex`.
2. Check `codex --version`, launch `codex` and sign in using an eligible ChatGPT account. Exit the interactive session before registering the server.
3. In n8n settings, enable instance-level MCP access. Copy the exact server URL shown in your instance.
4. For a local server at the example URL, run:

```powershell
codex mcp add n8n --url http://localhost:5678/mcp-server/http
codex mcp login n8n
codex mcp list
codex
```

Use the login command if OAuth is required and supported. Inside Codex, enter `/mcp` to inspect the active connection. Check the installed CLI's `codex mcp --help` if commands differ. If using token authentication instead, follow the client's configuration instructions and keep the token out of source control and recordings.

## Verify the connection

Ask Codex:

> Use the connected n8n MCP server to list its available tools and confirm whether workflow creation and inspection are available. Do not create, modify, publish, execute or delete anything yet. Use MCP directly.

If you want to test reading an existing workflow, grant MCP access only to a synthetic test workflow. Do not expose unrelated workflows with sensitive data.

## Build and troubleshoot

Paste [prompt.txt](prompt.txt) into Codex. Review proposed tool calls. If SDK validation fails, ask Codex to consult the workflow SDK reference and relevant node schemas, fix the exact validation error and validate again. A validated graph is not a created workflow. Ensure the creation tool receives the complete validated SDK code in its required argument. Check for an existing workflow before retrying creation to avoid duplicates.

After creation, refresh n8n, inspect nodes, execute manually and compare with the expected results in the README. Use [regression-test-prompt.txt](regression-test-prompt.txt) to test a small change. Restore the original timeline afterwards.

Never commit MCP tokens, personal configuration files, live credentials or sensitive pinned data. The final workflow should remain unpublished.
