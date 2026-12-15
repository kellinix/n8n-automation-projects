const records = $input.all().map(item => item.json);
const ready = records.filter(r => r.status === "READY");
const review = records.filter(r => r.status === "REVIEW");
const skipped = records.filter(r => r.status === "ALREADY_FULFILLED");
const orders = records.filter(r => r.orderExists);
const reconciled = orders.filter(r => r.status === "READY" || r.status === "ALREADY_FULFILLED");
const readyValue = ready.reduce((sum, record) => sum + record.expectedAmountPence, 0);
return [{
  json: {
    reconciliationDate: new Date().toISOString(),
    totalOrders: orders.length,
    totalReconciliationRecords: records.length,
    readyForFulfilment: ready.length,
    exceptions: review.length,
    alreadyFulfilled: skipped.length,
    unmatchedPayments: records.filter(r => !r.orderExists).length,
    reconciliationRate: orders.length ? (reconciled.length / orders.length * 100).toFixed(2) + "%" : "N/A",
    readyOrderValueGBP: (readyValue / 100).toFixed(2),
    allRecordsAccountedFor: records.length === ready.length + review.length + skipped.length
  }
}];
