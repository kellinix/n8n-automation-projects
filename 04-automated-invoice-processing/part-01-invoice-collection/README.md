# Part 1: Automatically Download Gmail PDF Attachments Using n8n

## Goal

Collect PDF attachments from incoming invoice emails and output one item per PDF, ready for Part 2.

## Build the workflow

```
Gmail Trigger → Separate PDF Attachments (Code)
```

### 1. Gmail Trigger

Create a Gmail Trigger and select your Gmail OAuth2 credential. Configure it to check for incoming messages. For this tutorial:

- Poll interval: every minute
- Event: Message Received
- Simplify: off
- Search filter: `subject:invoice has:attachment filename:pdf`
- Read status: read and unread
- Download attachments: on
- Attachment prefix: `attachment_` (if shown)

The wording of the settings may vary by n8n version. Make sure the trigger output contains the PDF under the Binary tab.

### 2. Separate PDF Attachments

Add a Code node, rename it **Separate PDF Attachments**, select JavaScript and **Run Once for All Items**. Paste the contents of [separate-pdf-attachments.js](separate-pdf-attachments.js).

The code loops through incoming email items and their binary attachments, keeps PDFs, and returns each PDF as a separate item with its file content under binary property `data`.

### 3. Test the workflow

Send a test email to the connected mailbox:

**Subject:** Invoice INV-1001 - Northbridge Office Supplies

**Body:**

> Hi Finance Team,
>
> Please find attached invoice INV-1001 for the office supplies delivered.
>
> Total amount: £264.00.
>
> Kind regards,  
> Northbridge Office Supplies

Attach [INV-1001-demo.pdf](../sample-invoices/INV-1001-demo.pdf), fetch a test event, and run the Code node.

Expected output: an item with `fileName` equal to `INV-1001-demo.pdf`, `status` equal to `READY_FOR_EXTRACTION`, and binary property `data` containing the PDF. Depending on the trigger's JSON structure, the subject may be nested in headers; adjust the subject mapping if needed.

### 4. Regression tests

| Scenario | Expected result |
| --- | --- |
| One PDF | One output item |
| Two PDFs attached to one email | Two output items |
| Two PDFs and a PNG attached to one email | Two output items; PNG excluded |
| PNG only (if passed to Code node directly) | No output items |

A Gmail search filter can exclude messages without PDFs before they reach the Code node. Use a direct Code-node test to check non-PDF filtering.

## Workflow export

[Download the two-node workflow](https://raw.githubusercontent.com/kellinix/n8n-automation-projects/main/04-automated-invoice-processing/part-01-invoice-collection/workflow.json) or [view the JSON](workflow.json). This copy contains the first two nodes from the Part 2 export. Import it into a blank workflow and select your own Gmail credential.

## Next part

[Extract structured invoice fields with Gemini](../part-02-invoice-extraction/).
