# Part 4 | Save checked invoices to Google Sheets using n8n

In Part 3 we checked invoices, spotted incorrect totals and detected repeated references within a batch. This time, save the invoices that pass those checks to a Google Sheets register.

**[Download the Part 4 practice files (.zip)](https://github.com/kellinix/n8n-automation-projects/raw/refs/heads/main/04-automated-invoice-processing/part-04-google-sheets/Invoice-Part-4-Practice-Files.zip)**

## What you need

- n8n and your own Google account.
- A blank Google spreadsheet. The practice invoices are included, so you don't need Gmail or Gemini for this part.
- For self-hosted n8n: a Google Cloud project and an OAuth client. You can use your existing project from the Gmail tutorial.

## Follow the video

1. Import [the starter workflow](01-Part-4-Starter.json) into a new n8n workflow to build the Google Sheets node yourself. Run it first and check that **Prepare spreadsheet row** receives one invoice.
2. In your existing [Google Cloud project](https://console.cloud.google.com/), open **APIs & Services > Library**, find **Google Sheets API**, and enable it if it isn't already enabled. Repeat for **Google Drive API**.
3. Create a new Google spreadsheet named **Invoice Register - Practice**. Rename the first sheet tab **Invoice**. Copy the tab-separated line from [02-Sheet-Headers.txt](02-Sheet-Headers.txt) into cell A1. The 11 labels should appear in columns A–K, one per cell.
4. Back in n8n, add a **Google Sheets** node after **Prepare spreadsheet row**. Select **Sheet Within Document > Append or Update Row**.
5. Create or select your own Google Sheets OAuth2 credential. If using your existing OAuth client, confirm the OAuth redirect URL in Google Cloud matches the one displayed in n8n, then sign in to Google for the Sheets credential. Never share or publish your client secret.
6. Select your practice spreadsheet and the **Invoice** tab. Choose **Map Automatically** for Mapping Column Mode. Select **invoice_key** as Column to Match On. Refresh the column list if necessary.
7. Execute the whole workflow and check the resulting rows in Sheets.

## Prefer the completed workflow?

Import [workflow.json](workflow.json), which is the exported workflow from the recording. The Google Sheets credential and spreadsheet selections have been removed so you can connect your own account and file. Its final test total is **264**, as recorded. Follow steps 2–3 and 5–6 above; the Google Sheets node is already included. Check the matching column before running. Change the test total back to **280** first if you want to reproduce the full test sequence below on a fresh spreadsheet.

## Try it yourself

| Test | Set Second invoice total to | Ready to record | Needs a person | Expected rows in a fresh practice register after this run |
| --- | --- | ---: | ---: | --- |
| First run | 280 | 1 | 3 | INV-1001 |
| Correct the total | 264 | 2 | 2 | INV-1001, INV-1002 |
| Repeat the corrected run | 264 | 2 | 2 | The same two rows, with no additional copies |

The corrected invoices each total £264. The invoice with a missing due date and the repeated invoice reference go to **Needs a person** and are not written to the spreadsheet.

The **invoice_key** combines the normalized supplier name and invoice number. **Append or Update Row** matches that key instead of creating a new row every time. This demonstrates sequential re-runs, not production-grade duplicate detection or safe concurrent processing. Existing matched rows can be overwritten. In a real system, review invoice revisions with a person and preserve an audit trail. No payments are made or approved here.

## Files

- [Starter workflow](01-Part-4-Starter.json)
- [Completed workflow](workflow.json)
- [Spreadsheet headers](02-Sheet-Headers.txt)
- [Quick-start guide](START-HERE.txt)

Official references: [Google Sheets node operations](https://docs.n8n.io/integrations/builtin/app-nodes/n8n-nodes-base.googlesheets/sheet-operations/) and [Google OAuth2 credential setup](https://docs.n8n.io/integrations/builtin/credentials/google/oauth-single-service/).

[Back to the invoice automation series](../)
