# Project 04: Automated Invoice Processing

Build a multi-part invoice automation system in n8n, using fictional invoices and test emails.

## Tutorial series

| Part | Topic | Resources |
| --- | --- | --- |
| 01 | Collect PDF invoice attachments from Gmail | [Workflow and JavaScript](part-01-invoice-collection/) |
| 02 | AI-powered invoice data extraction | [Full workflow, schema and prompt](part-02-invoice-extraction/) |
| 03 | Check totals and spot duplicate invoices | [Practice files and setup guide](part-03-invoice-validation/) |
| 04 | Save checked invoices to Google Sheets | [Starter, completed workflow and setup guide](part-04-google-sheets/) |
| 05 | Human approval with Gmail and Google Sheets | [Starter, completed reference and practice files](part-05-invoice-approval/) |
| 06 | Reporting and exception handling | Planned |

## Part 3 practice files

[Download the Part 3 ZIP](https://github.com/kellinix/n8n-automation-projects/raw/refs/heads/main/04-automated-invoice-processing/part-03-invoice-validation/Invoice-Part-3-Practice-Files.zip). Extract it, then import **01-Practice-Invoices.json** into a blank n8n workflow. You can follow the main exercise without Gmail or Gemini.

## Part 4 practice files

[Download the Part 4 ZIP](https://github.com/kellinix/n8n-automation-projects/raw/refs/heads/main/04-automated-invoice-processing/part-04-google-sheets/Invoice-Part-4-Practice-Files.zip). Follow the starter workflow alongside the video or import the completed workflow and connect your own Google Sheets credential. The guide includes setup for both Google Sheets API and Google Drive API, spreadsheet headers, and the repeated-run test.

## Part 5 practice files

[Download the Part 5 ZIP](https://github.com/kellinix/n8n-automation-projects/raw/refs/heads/main/04-automated-invoice-processing/part-05-invoice-approval/Invoice-Part-5-Practice-Files.zip). Import the starter or the completed reference, configure your test Gmail and Google Sheets credentials, and check that only explicitly approved invoices are recorded. The corrected Code node restores the original invoice after Gmail returns an approval response.

## Sample data

Download [INV-1001-demo.pdf](sample-invoices/INV-1001-demo.pdf) and attach it to a test email.

- Fictional supplier: Northbridge Office Supplies
- Fictional customer: Oakfield Retail Ltd
- Invoice total: £264.00

This invoice is synthetic and is not a payment request. Never commit real invoices, access tokens, client secrets, or personal data.

## Prerequisites

- All parts use n8n. The Part 3 practice workflow needs only n8n.
- Parts 4 and 5 use Google Sheets with your own Google Sheets OAuth2 credential. Enable Google Sheets API and Google Drive API in your Google Cloud project for self-hosted n8n.
- Parts 1, 2 and 5 and the optional Part 3 email exercise use a test Gmail account with OAuth2 configured in n8n.
- Part 2 and the optional Part 3 exercise also use a [Google Gemini credential](../05-google-gemini-setup/). The optional exercise uses an n8n data table to remember invoice references.

The [Part 2 workflow](part-02-invoice-extraction/workflow.json) includes both parts. Use the [Part 1 workflow](part-01-invoice-collection/workflow.json) if you only want the Gmail and PDF attachment steps.
