# Part 3 | Spot duplicate invoices and wrong totals in n8n

A supplier sends a reminder with the same £264 invoice attached. Enter it twice and your spreadsheet shows £528. In this exercise, n8n checks four fictional invoices and explains which ones need a closer look.

**[Download the Part 3 practice files (.zip)](https://github.com/kellinix/n8n-automation-projects/raw/refs/heads/main/04-automated-invoice-processing/part-03-invoice-validation/Invoice-Part-3-Practice-Files.zip)**

## Follow the video

You only need n8n for the main exercise. The examples and code are built in.

1. Extract the ZIP. Open **INV-1001-demo.pdf** to see the original bill.
2. In a blank n8n workflow, open the three-dot menu and select **Import → From file** or **Import from File**.
3. Choose **01-Practice-Invoices.json** and click **Execute workflow**.
4. Open **Check invoices**, then choose **Table** under **Output**. Read the first three columns to see the invoice number, decision and reason.

| Invoice | Decision | Why |
| --- | --- | --- |
| INV-1001 | Ready to record | £220 plus £44 VAT comes to £264. |
| INV-1002 | Check details | The total is £280, which is £16 too high. |
| INV-1003 | Check details | The due date is missing. |
| INV-1001 again | Possible duplicate | The same supplier and invoice number appeared earlier in this run. |

Open **Try a different total** and change **Second invoice total** from **280** to **264**. Run the whole workflow again. Two invoices should now be ready and two should need review. All four totals match, but only one invoice repeats the supplier and invoice number.

The practice workflow starts fresh each time. It does not send emails, update a spreadsheet or approve payments.

## What if the reminder arrives tomorrow?

The [optional Gmail workflow](extra/02-Part-3-With-Gmail.json) continues from [Part 2](../part-02-invoice-extraction/). It uses a small n8n data table to remember references between runs. Follow the [two-email setup guide](extra/Two-emails.txt) with your own test Gmail and Gemini connections. Use fictional data and run one test at a time.

## Individual files

- [Practice workflow](01-Practice-Invoices.json)
- [Sample PDF](../sample-invoices/INV-1001-demo.pdf)
- [Quick-start instructions](START-HERE.txt)

These examples assume a simple GBP invoice with a due date and a total equal to the subtotal plus VAT. Check discrepancies against the original bill. A matching reference could be a revision, and a correct total alone cannot establish that an invoice is genuine.

[Back to the invoice automation series](../)
