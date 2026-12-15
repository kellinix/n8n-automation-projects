return $input.all().map(item => ({
  json: {
    ...item.json,
    action: "FULFILMENT_SIMULATED",
    idempotencyKey: `fulfilment:${item.json.orderId}`,
    processedAt: new Date().toISOString()
  }
}));
