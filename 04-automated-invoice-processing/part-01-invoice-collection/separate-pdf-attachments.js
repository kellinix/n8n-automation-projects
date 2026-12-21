const results = [];
const emails = $input.all();

for (let i = 0; i < emails.length; i++) {
  const email = emails[i];
  const attachments = email.binary ?? {};

  for (const [key, file] of Object.entries(attachments)) {
    const fileName = file.fileName ?? "";
    const isPdf = file.mimeType === "application/pdf" ||
      fileName.toLowerCase().endsWith(".pdf");

    if (!isPdf) continue;

    results.push({
      json: {
        emailId: email.json.id ?? null,
        subject: email.json.subject ?? "",
        fileName: fileName,
        mimeType: file.mimeType,
        status: "READY_FOR_EXTRACTION"
      },
      binary: { data: file },
      pairedItem: { item: i }
    });
  }
}

return results;
