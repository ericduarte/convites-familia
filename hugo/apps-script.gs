/** Backend RSVP do convite do Hugo. Use em uma planilha NOVA. */
function doPost(e) {
  const sheet = SpreadsheetApp.getActiveSpreadsheet().getSheets()[0];
  if (sheet.getLastRow() === 0) sheet.appendRow(['Data/Hora', 'Nome', 'Acompanhantes', 'Vai?', 'Total', 'Recado', 'Origem']);
  const data = JSON.parse(e.postData.contents || '{}');
  const clean = (value, max) => String(value || '').trim().slice(0, max).replace(/^[=+\-@]/, "'$&");
  const attending = data.attending === true;
  const guests = Math.max(0, Math.min(10, parseInt(data.guests, 10) || 0));
  sheet.appendRow([new Date(), clean(data.name, 80), attending ? guests : 0, attending ? 'Sim' : 'Não', attending ? guests + 1 : 0, clean(data.message, 300), 'Convite Hugo']);
  return ContentService.createTextOutput(JSON.stringify({ ok: true })).setMimeType(ContentService.MimeType.JSON);
}
