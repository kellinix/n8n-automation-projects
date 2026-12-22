# Connect Google Gemini to n8n

Use a fictional invoice to check that Gemini can read a prompt and return the invoice number and final total. This standalone exercise needs no Gmail connection or PDF.

**[Download the workflow JSON](https://github.com/kellinix/n8n-automation-projects/raw/refs/heads/main/05-google-gemini-setup/Gemini-Connection-Test.json)** · [View the workflow](Gemini-Connection-Test.json) · [Copy the two test prompts](prompts.txt)

## Set up the connection

1. Open [Google AI Studio](https://aistudio.google.com/apikey). Create or select a Gemini API key in your project. Check its [pricing and quota](https://ai.google.dev/gemini-api/docs/pricing) before running the test.
2. Open a blank workflow in n8n. In the three-dot menu, choose **Import JSON** or **Import from File**, depending on your version. Select the downloaded JSON.
3. Open **Google Gemini Chat Model** beneath **Basic LLM Chain**. Create a Gemini credential and leave the host set to `https://generativelanguage.googleapis.com`. Paste your key into the credential's **API Key** field and save it. Keep the key out of prompts, screenshots and GitHub.
4. Check the model selection. The example uses `models/gemini-3.1-flash-lite`. If it isn't available, choose a text model your project can access and check the cost.
5. Click **Execute Workflow** and inspect the output of **Basic LLM Chain**.

## Check the answer

The first [prompt](prompts.txt) is already in the workflow. Look for this one-line response:

```text
INV-1001, £264.00
```

The subtotal is £220 and VAT is £44. A reply with £220 means Gemini responded but picked the subtotal. Check that the prompt asks for the final total.

For a second test, replace **Prompt (User Message)** with the second prompt and run again. You should see a short explanation of automation using an everyday example.

## Building it from scratch?

Connect **Manual Trigger** to **Basic LLM Chain**. Choose **Define below** for the prompt source and paste the first prompt. Use the **Model** connector under the chain to add **Google Gemini Chat Model**. Continue from step 3 above.

## Troubleshooting

- **Missing prompt**: check that you selected **Define below** and entered text.
- **Authentication error**: check that the Gemini credential is saved and selected on the model node. A newly created key may take a moment to activate.
- **Quota error**: check the project's usage limits and model access before retrying.

[Gemini credentials in n8n](https://docs.n8n.io/integrations/builtin/credentials/googleai/) · [Google Gemini Chat Model](https://docs.n8n.io/integrations/builtin/cluster-nodes/sub-nodes/n8n-nodes-langchain.lmchatgooglegemini/) · [Invoice automation series](../04-automated-invoice-processing/)
