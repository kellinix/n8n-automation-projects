const records = $input.all().map(item => item.json);
const groups = new Map();
const transactionOwners = new Map();

for (const record of records) {
  if (!groups.has(record.orderId)) {
    groups.set(record.orderId, { orders: [], payments: [] });
  }
  const group = groups.get(record.orderId);
  if (record.type === "order") {
    group.orders.push(record);
  } else {
    group.payments.push(record);
    if (!transactionOwners.has(record.transactionId)) {
      transactionOwners.set(record.transactionId, new Set());
    }
    transactionOwners.get(record.transactionId).add(record.orderId);
  }
}

const results = [];
for (const [orderId, group] of groups) {
  const issues = new Set();
  const order = group.orders[0];
  const latestPayments = new Map();

  if (!order) issues.add("ORDER_NOT_FOUND");
  if (order) {
    const conflictingOrder = group.orders.some(record =>
      record.amount !== order.amount ||
      record.currency !== order.currency ||
      record.fulfilled !== order.fulfilled
    );
    if (conflictingOrder) issues.add("CONFLICTING_ORDER_DATA");
  }

  for (const payment of group.payments) {
    if (transactionOwners.get(payment.transactionId).size > 1) {
      issues.add("TRANSACTION_LINKED_TO_MULTIPLE_ORDERS");
    }
    const previous = latestPayments.get(payment.transactionId);
    if (previous && (
      previous.amount !== payment.amount ||
      previous.currency !== payment.currency
    )) {
      issues.add("CONFLICTING_PAYMENT_DATA");
    }
    if (previous && previous.timestamp === payment.timestamp &&
      previous.status !== payment.status) {
      issues.add("CONFLICTING_PAYMENT_STATUS");
    }
    if (!previous || Date.parse(payment.timestamp) > Date.parse(previous.timestamp)) {
      latestPayments.set(payment.transactionId, payment);
    }
  }

  const transactions = [...latestPayments.values()];
  const successfulPayments = transactions.filter(payment => payment.status === "paid");
  const paidAmount = successfulPayments.reduce((sum, payment) => sum + payment.amount, 0);
  if (transactions.length === 0) {
    issues.add("MISSING_PAYMENT");
  } else if (successfulPayments.length === 0) {
    issues.add("NO_SUCCESSFUL_PAYMENT");
  }
  if (successfulPayments.length > 1) issues.add("MULTIPLE_SUCCESSFUL_PAYMENTS");
  if (order && successfulPayments.length > 0) {
    const currencyMismatch = successfulPayments.some(payment => payment.currency !== order.currency);
    if (currencyMismatch) {
      issues.add("CURRENCY_MISMATCH");
    } else if (paidAmount !== order.amount) {
      issues.add("AMOUNT_MISMATCH");
    }
  }

  let status;
  if (issues.size > 0) {
    status = "REVIEW";
  } else if (order.fulfilled) {
    status = "ALREADY_FULFILLED";
  } else {
    status = "READY";
  }
  const comparable = order &&
    !issues.has("CONFLICTING_ORDER_DATA") &&
    !issues.has("CONFLICTING_PAYMENT_DATA") &&
    !issues.has("CURRENCY_MISMATCH");
  results.push({
    json: {
      orderId,
      expectedAmountPence: order?.amount ?? null,
      paidAmountPence: issues.has("CURRENCY_MISMATCH") ? null : paidAmount,
      differencePence: comparable ? paidAmount - order.amount : null,
      currency: order?.currency ?? null,
      successfulPayments: successfulPayments.length,
      transactionIds: transactions.map(payment => payment.transactionId).join(", "),
      orderExists: Boolean(order),
      previouslyFulfilled: order?.fulfilled ?? false,
      status,
      reason: [...issues].join("; ") ||
        (status === "ALREADY_FULFILLED" ? "Previously processed" : "All validation checks passed")
    }
  });
}
return results;
