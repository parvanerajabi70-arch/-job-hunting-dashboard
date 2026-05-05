// ===== Job Hunting Dashboard - Google Apps Script =====
// نحوه نصب: Extensions → Apps Script → این کد رو paste کن → Save → Run → showDashboard

function onOpen() {
  SpreadsheetApp.getUi()
    .createMenu('📊 Dashboard')
    .addItem('نمایش داشبورد', 'showDashboard')
    .addToUi();
}

function showDashboard() {
  const html = HtmlService.createHtmlOutputFromFile('dashboard')
    .setTitle('Job Hunting Dashboard')
    .setWidth(420);
  SpreadsheetApp.getUi().showSidebar(html);
}

function getData() {
  const ss = SpreadsheetApp.getActiveSpreadsheet();
  const sheet = ss.getSheets()[0];
  const data = sheet.getDataRange().getValues();
  const headers = data[0].map(h => String(h));
  const rows = [];
  for (let i = 1; i < data.length; i++) {
    if (data[i][0] && String(data[i][0]).trim() !== '') {
      rows.push(data[i].map(c => String(c)));
    }
  }
  return JSON.stringify({ headers: headers, rows: rows });
}
