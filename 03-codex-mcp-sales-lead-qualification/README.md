# Build With Emeka | Project 03
## Connect ChatGPT (Codex) to n8n using MCP

Create an Automated Sales Lead Qualification workflow directly in a local n8n instance using Codex CLI and the Model Context Protocol (MCP), without manually importing workflow JSON.

## Tutorial resources

- [MCP setup and troubleshooting](mcp-setup.md)
- [Workflow creation prompt](prompt.txt)
- [Regression test prompt](regression-test-prompt.txt)

The original exported workflow JSON from the recording has not yet been supplied for publication. Use the prompt to reproduce the project directly through MCP. AI-generated configurations can vary; review and test your result before relying on it.

## Expected results

| Lead | Budget (GBP) | Timeline (days) | Category |
| --- | ---: | ---: | --- |
| L001 | 15000 | 15 | Hot |
| L002 | 7000 | 60 | Warm |
| L003 | 2000 | 120 | Cold |
| L004 | 20000 | 10 | Hot |
| L005 | 6000 | 45 | Warm |
| L006 | 1500 | 180 | Cold |

Expected summary: 6 valid leads, 0 invalid, 2 Hot (£35,000), 2 Warm (£13,000), 2 Cold (£3,500); combined potential budget £51,500. These are acceptance criteria calculated from the sample inputs, not evidence of an execution.

All customer data is synthetic and actions are simulated. Keep the workflow unpublished and do not expose credentials or unrelated workflows. No runtime LLM or external integration is required for the requested workflow.
