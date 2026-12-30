# Part 5 | Automate invoice approvals with Gmail, n8n and Google Sheets

After checking invoices and saving valid ones in Part 4, add a human approval requirement: only an explicitly approved invoice is recorded in the separate **Approved** tab. No paid AI API is needed.

**[Download the Part 5 practice ZIP](https://github.com/kellinix/n8n-automation-projects/raw/refs/heads/main/04-automated-invoice-processing/part-05-invoice-approval/Invoice-Part-5-Practice-Files.zip)**

## Start here

1. Connect your own test Gmail and Google Sheets credentials in n8n. For self-hosted n8n, enable Gmail API, Google Sheets API and Google Drive API in your existing Google Cloud project.
2. In your practice spreadsheet from Part 4, create a new tab named **Approved**. Paste the tab-separated [headers](02-Approved-Sheet-Headers.txt) into A1. Check that the 13 field names occupy columns A–M.
3. Import the [starter workflow](01-Part-5-Starter.json) into a new n8n workflow. Keep the second invoice total at **280** for this exercise. Run it once: INV-1001 (GBP 264) is eligible for approval; three other records need review.
4. Add Gmail **Send and Wait for Response** after One invoice for approval. Set the response type to Approval, with Approve and Decline buttons, and set a wait limit if available. Use the [copy-and-paste snippets](03-Copy-and-Paste.txt).
5. Add the **Approved?** IF node. Require the boolean true; false, missing, and non-boolean values must not go to Sheets.
6. On the true branch, add **Prepare approved row**, a JavaScript Code node in Run Once for All Items mode. Copy the complete snippet. Connect **Google Sheets > Append or Update Row** afterwards. Select Approved, Map Automatically, matching on invoice_key. The blocked branch has no Sheets node.
7. Use a fresh test email each time. Decline first and verify that no invoice is saved; then approve a new request and confirm that INV-1001 is recorded with APPROVED and a timestamp.

## Prefer the completed reference?

Import [04-Completed-Reference.json](04-Completed-Reference.json) into a separate workflow. This is a credential-free reference constructed for the tutorial, not a direct export of the recorded instance. Set your own test email recipient, Gmail and Sheets credentials, spreadsheet and tab. Do not run both workflows simultaneously.

## Troubleshooting

**Code doesn't return items properly:** the Code node must return an array of items. **Only a data column appears in Sheets:** Gmail returns the approval decision, not all invoice fields. The complete Prepare approved row code retrieves the original invoice using the node named One invoice for approval and adds approval_status and approval_recorded_at. Do not use only return $input.all().

For the fictional practice register, remove any earlier invalid test row and the extra data column before re-running. Preserve genuine invoice history in real systems.

## Expected test results

| Scenario | Expected result |
| --- | --- |
| Declined, missing, or non-boolean approval | No write |
| Explicit boolean true | INV-1001, GBP 264, APPROVED |
| Sequential repeat with the same key | One matched practice row |
| More than one eligible invoice | Guard stops the exercise |

The included Node.js test (`node test.cjs`) simulates validation, routing, return shape, and key matching. It does not contact Gmail, Sheets, or a live n8n instance.

## Important

This is a training workflow for **one eligible invoice per execution**, not a payment approval or production-grade accounts payable system. Gmail approval links are not independent proof of identity. Do not forward or expose them. A localhost approval link works on the host computer only. Production workflows need authenticated approvers, invoice/version identity, tamper-resistant audit history and safe handling of timeouts and concurrency. Approval timestamps here record when the workflow creates the row; they are not independent evidence of who approved it. The sample invoices are fictional.

[Quick-start guide](START-HERE.txt) · [Sample invoice PDF](INV-1001-demo.pdf) · [Back to the tutorial series](../)
