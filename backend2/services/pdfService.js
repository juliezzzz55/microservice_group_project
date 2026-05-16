function escapePdfText(value) {
  return String(value ?? "")
    .replace(/\\/g, "\\\\")
    .replace(/\(/g, "\\(")
    .replace(/\)/g, "\\)")
    .replace(/[^\x20-\x7E]/g, "?");
}

function buildPdf(lines) {
  const textCommands = lines
    .map((line, index) => `${index === 0 ? "BT /F1 12 Tf 50 780 Td" : "0 -18 Td"} (${escapePdfText(line)}) Tj`)
    .join("\n");

  const contentStream = `${textCommands}\nET`;

  const objects = [
    "1 0 obj << /Type /Catalog /Pages 2 0 R >> endobj",
    "2 0 obj << /Type /Pages /Count 1 /Kids [3 0 R] >> endobj",
    "3 0 obj << /Type /Page /Parent 2 0 R /MediaBox [0 0 595 842] /Resources << /Font << /F1 4 0 R >> >> /Contents 5 0 R >> endobj",
    "4 0 obj << /Type /Font /Subtype /Type1 /BaseFont /Helvetica >> endobj",
    `5 0 obj << /Length ${Buffer.byteLength(contentStream, "utf8")} >> stream\n${contentStream}\nendstream endobj`,
  ];

  let pdf = "%PDF-1.4\n";
  const offsets = [0];

  for (const object of objects) {
    offsets.push(Buffer.byteLength(pdf, "utf8"));
    pdf += `${object}\n`;
  }

  const xrefOffset = Buffer.byteLength(pdf, "utf8");
  pdf += `xref\n0 ${objects.length + 1}\n`;
  pdf += "0000000000 65535 f \n";

  for (let index = 1; index < offsets.length; index += 1) {
    pdf += `${String(offsets[index]).padStart(10, "0")} 00000 n \n`;
  }

  pdf += `trailer << /Size ${objects.length + 1} /Root 1 0 R >>\nstartxref\n${xrefOffset}\n%%EOF`;

  return Buffer.from(pdf, "utf8");
}

export function genererFacturePdf(reservation) {
  const lines = [
    "JULEMMA HOTEL - Confirmation de reservation",
    "",
    `Reservation: ${reservation.id}`,
    `Client: ${reservation.clientFirstName || ""} ${reservation.clientLastName || ""}`.trim(),
    `Email: ${reservation.clientEmail || ""}`,
    `Telephone: ${reservation.clientPhone || "-"}`,
    `Chambre: ${reservation.roomName || reservation.roomSlug || "-"}`,
    `Arrivee: ${reservation.arrival || "-"}`,
    `Depart: ${reservation.departure || "-"}`,
    `Voyageurs: ${reservation.travelers || `${reservation.adults || 0} adulte(s), ${reservation.children || 0} enfant(s)`}`,
    `Nuits: ${reservation.nights || 0}`,
    `Prix de base: ${Number(reservation.basePrice || 0).toFixed(2)} CHF`,
    `Total: ${Number(reservation.totalPrice || 0).toFixed(2)} CHF`,
    `Statut: ${reservation.status || "Validee"}`,
    `Date d'emission: ${new Date().toISOString()}`,
  ];

  return buildPdf(lines);
}
