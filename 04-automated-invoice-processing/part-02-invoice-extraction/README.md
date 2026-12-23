# Part 2 | Extract PDF invoice data with Gemini in n8n

**[Download the complete n8n workflow](https://raw.githubusercontent.com/kellinix/n8n-automation-projects/main/04-automated-invoice-processing/part-02-invoice-extraction/workflow.json)** · [View the JSON](workflow.json) · [Sample invoice](../sample-invoices/INV-1001-demo.pdf)

The workflow includes the Gmail and attachment steps from [Part 1](../part-01-invoice-collection/). Import it into a blank workflow. You only need one copy running.

## Follow along

1. Save the workflow JSON. In a blank n8n workflow, open the three-dot menu and choose **Import JSON** or **Import from File**, depending on your version.
2. Keep the workflow inactive while testing. Select your Gmail OAuth2 credential in **Gmail Trigger** and your [Gemini credential](../../05-google-gemini-setup/) in **Google Gemini Chat Model**. The recorded workflow selects `models/gemini-3.5-flash-lite`. If it isn't listed, choose an available text model and check the price and quota for your project.
3. Use a test mailbox. The original Gmail search matches invoice emails with PDF attachments. Narrow it to `subject:"Invoice INV-1001" has:attachment filename:pdf` for this demo. Send yourself the sample PDF with the subject **Invoice INV-1001 - Northbridge Office Supplies**.
4. Fetch a test event and execute **Separate PDF Attachments**. Check that only the fictional sample appears in **Binary → data**. The workflow sends the extracted invoice text to Gemini.
5. Run **Extract from File** and inspect the `text` field. If it is empty, check your PDF. Scans without a text layer may need OCR.
6. Execute **Information Extractor**. Open the JSON result and compare `output` with the [expected example](expected-output.json). The example comes from the demo PDF. Actual AI output can vary.

## Build on Part 1 manually

| Node | Setting |
| --- | --- |
| Extract from File | Extract From PDF, input binary field `data` |
| Information Extractor | Text expression `{{ $json.text }}` |
| Schema Type | Define using JSON Schema. Paste [invoice-schema.json](invoice-schema.json) into Input Schema. |
| System Prompt Template | Under Options, paste [system-prompt.txt](system-prompt.txt). |
| Google Gemini Chat Model | Connect it to the model port under Information Extractor. |

## Check the result

The supplier is Northbridge Office Supplies and the customer is Oakfield Retail Ltd. Invoice **INV-1001** was issued on **17 December 2026** and is due **16 January 2027**. The £220 subtotal plus £44 VAT gives a total of **£264**. Check that the VAT field contains 44, not the percentage 20.

To test a missing due date, temporarily change the extractor's Text expression to:

```js
{{ $json.text.replace(/16\s+January\s+2027/gi, '') }}
```

Verify that the preview no longer includes the date. Run the extractor and look for `due_date: null` with `total: 264`. A guessed date fails the test. Restore `{{ $json.text }}` before saving.

This tutorial stops at extraction. It does not validate, approve or pay invoices. Keep credentials and real invoices out of public files.
