/**
 * GATA 3.0 — registration endpoint (Google Apps Script).
 *
 * Setup: see google-apps-script/README.md
 * Paste this into Extensions → Apps Script of the Google Sheet that should
 * store registrations, then Deploy → New deployment → Web app.
 */

var SHEET_NAME = 'Registrations';

// Target spreadsheet (from its URL: /spreadsheets/d/<ID>/edit).
// Leave empty to use the spreadsheet this script is attached to.
var SPREADSHEET_ID = '17Vz9wDwWfk28TA0EhlCKfG8LWHQ3TkIiL7oDNbiY8dY';

var HEADERS = [
  'Timestamp',
  'Full name',
  'Phone / WhatsApp',
  'Email',
  'University / institution',
  'Program / degree & semester',
  'Technical background',
  'How did you get to know about GATA 3.0?',
  'Availability confirmed',
  'Consent given',
];

function doPost(e) {
  var lock = LockService.getScriptLock();
  try {
    lock.waitLock(10000);

    var data = JSON.parse((e && e.postData && e.postData.contents) || '{}');

    // Honeypot: bots fill this hidden field, humans never see it.
    if (clean(data.website, 100)) {
      return json({ ok: true });
    }

    var fullName = clean(data.fullName, 120);
    var phone = clean(data.phone, 30);
    var email = clean(data.email, 254);

    if (!fullName || !phone) {
      return json({ ok: false, error: 'Name and phone are required.' });
    }
    if (email && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      return json({ ok: false, error: 'Invalid email.' });
    }
    if (data.availability !== true || data.consent !== true) {
      return json({ ok: false, error: 'Availability and consent are required.' });
    }

    var sheet = getSheet();
    sheet.appendRow([
      new Date(),
      fullName,
      phone,
      email,
      clean(data.institution, 160),
      clean(data.degree, 160),
      clean(data.background, 1500),
      clean(data.referralSource, 1500),
      'Yes',
      'Yes',
    ]);

    return json({ ok: true });
  } catch (err) {
    return json({ ok: false, error: 'Server error.' });
  } finally {
    try { lock.releaseLock(); } catch (ignore) {}
  }
}

// Visiting the URL in a browser just confirms the deployment is alive.
function doGet() {
  return json({ ok: true, service: 'GATA 3.0 registrations' });
}

/**
 * Cleanup helpers — run these by hand from the Apps Script editor
 * (select the function in the toolbar, click Run). They are NOT reachable
 * from the web app, so nobody can delete rows through the public URL.
 *
 * A row counts as test/demo data when the Full name starts with one of
 * TEST_NAME_PREFIXES. Real registrations are never touched.
 *   1. previewTestRows()  — only logs which rows WOULD be deleted (View → Logs)
 *   2. deleteTestRows()   — deletes them (bottom-up so row numbers stay valid)
 */
var TEST_NAME_PREFIXES = ['[DEMO]', '[SIM-TEST]', 'TEST - delete me', '(FICTIONAL)'];

function findTestRows_() {
  var sheet = getSheet();
  var last = sheet.getLastRow();
  var hits = [];
  if (last < 2) return { sheet: sheet, hits: hits };
  var names = sheet.getRange(2, 2, last - 1, 1).getValues();
  for (var i = 0; i < names.length; i++) {
    var name = String(names[i][0]).replace(/^'/, '').trim();
    for (var p = 0; p < TEST_NAME_PREFIXES.length; p++) {
      if (name.indexOf(TEST_NAME_PREFIXES[p]) === 0) {
        hits.push({ row: i + 2, name: name });
        break;
      }
    }
  }
  return { sheet: sheet, hits: hits };
}

function previewTestRows() {
  var found = findTestRows_();
  Logger.log('%s test row(s) would be deleted:', found.hits.length);
  found.hits.forEach(function (h) { Logger.log('row %s: %s', h.row, h.name); });
}

function deleteTestRows() {
  var found = findTestRows_();
  for (var i = found.hits.length - 1; i >= 0; i--) {
    found.sheet.deleteRow(found.hits[i].row);
  }
  Logger.log('Deleted %s test row(s). Rows left (incl. header): %s',
    found.hits.length, found.sheet.getLastRow());
}

function getSheet() {
  var ss = SPREADSHEET_ID
    ? SpreadsheetApp.openById(SPREADSHEET_ID)
    : SpreadsheetApp.getActiveSpreadsheet();
  var sheet = ss.getSheetByName(SHEET_NAME);
  if (!sheet) {
    sheet = ss.insertSheet(SHEET_NAME);
  }
  if (sheet.getLastRow() === 0) {
    sheet.appendRow(HEADERS);
    sheet.setFrozenRows(1);
    sheet.getRange(1, 1, 1, HEADERS.length).setFontWeight('bold');
  }
  return sheet;
}

// Trim, cap length, and neutralise spreadsheet formulas (=, +, -, @).
function clean(value, max) {
  var s = String(value == null ? '' : value).trim().slice(0, max);
  if (/^[=+\-@]/.test(s)) s = "'" + s;
  return s;
}

function json(obj) {
  return ContentService
    .createTextOutput(JSON.stringify(obj))
    .setMimeType(ContentService.MimeType.JSON);
}
