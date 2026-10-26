// Sprout Pot backend: one row per email. Later taps update that row instead of adding new ones.
const SHEET_NAME = 'Waitlist';
const HEADERS = ['Signed up', 'Email', 'Struggle', 'Decor', 'Price', 'Source', 'Last updated'];

function doPost(e) {
  const lock = LockService.getScriptLock();
  lock.waitLock(10000);
  try {
    const p = JSON.parse(e.postData.contents);
    const email = String(p.email || '').trim();
    if (!/^\S+@\S+\.\S+$/.test(email)) return out({ ok: false, error: 'invalid email' });
    const ss = SpreadsheetApp.getActiveSpreadsheet();
    const sh = ss.getSheetByName(SHEET_NAME) || ss.insertSheet(SHEET_NAME);
    if (sh.getLastRow() === 0) { sh.appendRow(HEADERS); sh.setFrozenRows(1); }
    const clean = v => String(v || '').slice(0, 200).replace(/^[=+\-@]/, "'$&"); // blocks formula injection
    const emails = sh.getRange(2, 2, Math.max(sh.getLastRow() - 1, 1), 1).getValues()
                     .flat().map(v => String(v).toLowerCase());
    const i = emails.indexOf(email.toLowerCase());
    if (i === -1) {
      sh.appendRow([new Date(), email, clean(p.struggle), clean(p.decor), clean(p.price), clean(p.source), new Date()]);
    } else {
      const row = i + 2;
      [['struggle', 3], ['decor', 4], ['price', 5]].forEach(([k, c]) => { if (p[k]) sh.getRange(row, c).setValue(clean(p[k])); });
      sh.getRange(row, 7).setValue(new Date());
    }
    return out({ ok: true });
  } catch (err) {
    return out({ ok: false, error: String(err) });
  } finally {
    lock.releaseLock();
  }
}

function doGet() { return out({ ok: true, service: 'Sprout Pot waitlist' }); }
function out(o) { return ContentService.createTextOutput(JSON.stringify(o)).setMimeType(ContentService.MimeType.JSON); }
