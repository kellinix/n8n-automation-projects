function order(eventId, orderId, amount, fulfilled = false) {
  return {
    type: "order",
    eventId,
    orderId,
    amount,
    currency: "GBP",
    fulfilled
  };
}

function payment(eventId, orderId, transactionId, amount, status, minute) {
  return {
    type: "payment",
    eventId,
    orderId,
    transactionId,
    amount,
    currency: "GBP",
    status,
    timestamp: `2026-12-01T10:${String(minute).padStart(2, "0")}:00Z`
  };
}

const orders = [
  order("E001", "ORD101", 1200),
  order("E001", "ORD101", 1200),
  order("E002", "ORD102", 2500),
  order("E003", "ORD103", 1800),
  order("E004", "ORD104", 3000),
  order("E005", "ORD105", 1500),
  order("E006", "ORD106", 4000),
  order("E007", "ORD106", 4500),
  order("E008", "ORD107", 2200, true),
  order("E009", "ORD108", 1000)
];

const payments = [
  payment("P001", "ORD101", "TX101", 1200, "paid", 1),
  payment("P001", "ORD101", "TX101", 1200, "paid", 1),
  payment("P002", "ORD102", "TX102", 2500, "failed", 2),
  payment("P003", "ORD102", "TX102", 2500, "paid", 5),
  payment("P004", "ORD104", "TX104", 2800, "paid", 6),
  payment("P005", "ORD105", "TX105", 1500, "failed", 7),
  payment("P006", "ORD106", "TX106", 4000, "paid", 8),
  payment("P007", "ORD107", "TX107", 2200, "paid", 9),
  payment("P008", "ORD108", "TX108A", 1000, "paid", 10),
  payment("P009", "ORD108", "TX108B", 1000, "paid", 11),
  payment("P010", "ORD109", "TX109", 900, "paid", 12)
];

return [...orders, ...payments].map(event => ({ json: event }));
