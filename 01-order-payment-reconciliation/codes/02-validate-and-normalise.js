const items = $input.all();
const uniqueEvents = new Map();

for (const item of items) {
  const record = { ...item.json };
  record.type = String(record.type ?? "").trim().toLowerCase();
  record.eventId = String(record.eventId ?? "").trim().toUpperCase();
  record.orderId = String(record.orderId ?? "").trim().toUpperCase();
  record.currency = String(record.currency ?? "").trim().toUpperCase();

  if (
    !record.eventId ||
    !record.orderId ||
    !["order", "payment"].includes(record.type) ||
    !Number.isSafeInteger(record.amount) ||
    record.amount <= 0 ||
    !record.currency
  ) {
    throw new Error("Invalid event: " + record.eventId);
  }

  if (record.type === "order") {
    if (typeof record.fulfilled !== "boolean") {
      throw new Error("Invalid fulfilment status");
    }
  }

  if (record.type === "payment") {
    record.status = String(record.status ?? "").trim().toLowerCase();
    record.transactionId = String(record.transactionId ?? "").trim().toUpperCase();
    if (
      !record.transactionId ||
      !["paid", "failed", "pending"].includes(record.status) ||
      !Number.isFinite(Date.parse(record.timestamp))
    ) {
      throw new Error("Invalid payment: " + record.eventId);
    }
    record.timestamp = new Date(record.timestamp).toISOString();
  }

  const key = `${record.type}:${record.eventId}`;
  const fingerprint = JSON.stringify(
    Object.entries(record).sort(([a], [b]) => a.localeCompare(b))
  );
  if (uniqueEvents.has(key)) {
    if (uniqueEvents.get(key).fingerprint !== fingerprint) {
      throw new Error("Conflicting duplicate event: " + key);
    }
    continue;
  }
  uniqueEvents.set(key, { record, fingerprint });
}
return [...uniqueEvents.values()].map(({ record }) => ({ json: record }));
