# Build With Emeka | Project 02
## Build n8n Workflows with ChatGPT Using Just a Prompt

Learn how to generate, import, test and improve n8n workflows with natural-language prompts. This project automates customer support ticket classification, priority assignment and routing using deterministic JavaScript rules. ChatGPT helps build the workflow; no LLM or external API is called when it runs.

## Download the files

| File | Description |
| --- | --- |
| [customer_support_automation.json](customer_support_automation.json) | Original workflow: classification, departmental routing and management summary |
| [customer_support_escalation.json](customer_support_escalation.json) | Enhanced workflow with an independent urgent-ticket escalation branch |
| [prompt.txt](prompt.txt) | Initial tutorial prompt |
| [improvement-prompt.txt](improvement-prompt.txt) | Follow-up prompt to add urgent escalation |

Both JSON files are based on the actual exported tutorial workflows, with instance-specific metadata and top-level workflow/version identifiers removed for public sharing. Node configurations, code and connections are preserved.

## Getting started

1. Use a running n8n 2.x instance (self-hosted is fine).
2. Open a JSON file above and download the raw file.
3. Create a new n8n workflow and choose **Import from File** from the workflow menu.
4. Select the downloaded JSON and execute the workflow manually.
5. Inspect Classify and Prioritise, the departmental outputs and Management Summary.
6. Import the escalation version into a separate new workflow and repeat. Check Escalate to Management.

No credentials or paid AI integrations are needed to run these examples. Both versions are inactive by default. All eight tickets are synthetic; departmental assignments and escalations are simulated.

## Expected results

| Ticket | Category | Priority | Department |
| --- | --- | --- | --- |
| T001 | Billing | Medium | Finance |
| T002 | Technical | High | IT Support |
| T003 | Refund | Medium | Customer Care |
| T004 | General | Low | General Support |
| T005 | Billing | Urgent | Finance |
| T006 | Technical | High | IT Support |
| T007 | Refund | Medium | Customer Care |
| T008 | General | Low | General Support |

Management Summary: 8 total tickets; 2 each in Billing, Technical, Refund and General; 1 Urgent, 2 High, 3 Medium, 2 Low; 0 manual-review tickets. The enhanced version additionally reports 1 escalated ticket (T005), while still routing that ticket to Finance. The escalation count represents tickets selected for simulated escalation, not delivery acknowledgements.

## Verification and limitations

The exported JSON, node references and JavaScript logic for the eight sample tickets were checked separately using a Node.js input mock. The public copies have not been re-imported into a live n8n instance as part of this publication check. Keyword classification is educational and can miss context or nuanced language. Unrecognised categories go to manual review. Production deployment would require robust classification, monitoring, privacy controls and real integrations.

Happy building!
