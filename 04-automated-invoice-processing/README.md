# Project 04: Automated Invoice Processing

Build a multi-part invoice automation system in n8n, using fictional invoices and test emails.

## Tutorial series

| Part | Topic | Resources |
| --- | --- | --- |
| 01 | Collect PDF invoice attachments from Gmail | [Workflow and JavaScript](part-01-invoice-collection/) |
| 02 | AI-powered invoice data extraction | [Full workflow, schema and prompt](part-02-invoice-extraction/) |
| 03 | Validation and duplicate detection | Planned |
| 04 | Google Sheets integration | Planned |
| 05 | Approval workflow | Planned |
| 06 | Reporting and exception handling | Planned |

## Sample data

Download [INV-1001-demo.pdf](sample-invoices/INV-1001-demo.pdf) and attach it to a test email.

- Fictional supplier: Northbridge Office Supplies
- Fictional customer: Oakfield Retail Ltd
- Invoice total: £264.00

This invoice is synthetic and is not a payment request. Never commit real invoices, access tokens, client secrets, or personal data.

## Prerequisites

- A running n8n instance
- Gmail OAuth2 credentials configured in n8n
- A Gmail account for testing
- For Part 2, a [Google Gemini credential](../05-google-gemini-setup/)

The [Part 2 workflow](part-02-invoice-extraction/workflow.json) includes both parts. Use the [Part 1 workflow](part-01-invoice-collection/workflow.json) if you only want the Gmail and PDF attachment steps.
