return $input.all().map(item => ({
  json: {
    ...item.json,
    action: "SKIPPED",
    message: "Order has already been fulfilled."
  }
}));
