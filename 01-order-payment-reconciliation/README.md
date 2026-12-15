# Build With Emeka | n8n Project 01
## Automated Order Processing & Payment Reconciliation

Companion code for the YouTube tutorial. All data is synthetic; there are no live credentials or payment integrations.

### Option 1: Follow the video manually
Create a Manual Trigger and use the six files in `codes/` in the corresponding Code nodes. Set JavaScript and Run Once for All Items. These snippets use n8n's `$input.all()` and are intended for the Code node, not direct execution as standalone scripts.

| File | Node name |
| --- | --- |
| 01-generate-test-data.js | Generate Test Data |
| 02-validate-and-normalise.js | Validate and Normalise |
| 03-reconcile-orders-and-payments.js | Reconcile Orders and Payments |
| 04-simulate-order-fulfilment.js | Simulate Order Fulfilment |
| 05-skip-previously-fulfilled-orders.js | Skip Previously Fulfilled Orders |
| 06-generate-reconciliation-summary.js | Generate Reconciliation Summary |

Connect Manual Trigger -> Generate Test Data -> Validate and Normalise -> Reconcile Orders and Payments. From reconciliation, connect two independent branches: Generate Reconciliation Summary and Route Reconciliation Results (Switch). Do not place the summary before the Switch.

Set Switch mode to Rules and compare `{{ $json.status }}` as a string using is equal to: READY -> Simulate Order Fulfilment; REVIEW -> Generate Exception Report; ALREADY_FULFILLED -> Skip Previously Fulfilled Orders. Use an extra fallback output for unexpected statuses and send it to manual investigation. For Generate Exception Report, use Convert to File, Convert to CSV, output field `data`, filename `reconciliation_exceptions.csv`, Header Row on. Download from its binary output.

### Option 2: Import the workflow
Import [order_reconciliation_workflow.json](order_reconciliation_workflow.json) into n8n using the workflow menu's Import from File option. Review the Switch rules and CSV options, then execute manually. This reconstructed workflow is not an export of the actual recording; import and native-node execution have not been verified in a running n8n instance. It uses only built-in nodes and remains inactive by default.

### Expected baseline
21 raw events -> 19 unique events -> 9 reconciliation records (8 orders + 1 unmatched payment).
- READY: 2 (ORD101, ORD102), £37 total
- REVIEW: 6 (ORD103, ORD104, ORD105, ORD106, ORD108, ORD109)
- ALREADY_FULFILLED: 1 (ORD107)
- Reconciliation rate: 37.50% (3 of 8 actual orders)
- Exceptions CSV: 6 rows (plus header)

### Regression tests
Restore the original input between tests. In Generate Test Data:
1. Change P004 from 2800 to 3000: ORD104 READY, 3 ready, 5 review.
2. Add an identical E001 order record: 22 raw events, 19 unique events, still 2 ready.
3. Comment out P003: ORD102 REVIEW, 1 ready, 7 review.
4. Mark both copies of E001 fulfilled: ORD101 ALREADY_FULFILLED.
5. Set both P001 currencies to USD: ORD101 REVIEW (modify the generated records or payment helper for only those records).
6. Move P002 after P003: ORD102 remains READY.
7. Set an amount to -100: validation throws an error.

Optional: run `node test.cjs` with Node.js 18+ to exercise these cases with a minimal n8n input mock. This tests the JavaScript logic, not n8n itself or its CSV node.

### Limitations
Educational batch simulation only. No real fulfilment occurs. The idempotency key is generated but not stored or enforced between executions. The reconciliation rules assume a simple single full payment; real deployments must handle refunds, partial payments, multi-currency reporting, persistent state, concurrency, audit logs and further validation. An invalid event stops the run. The code is preserved from the tutorial with minor formatting changes, not a production rewrite.
