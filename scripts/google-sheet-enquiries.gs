/**
 * Proteinworkk enquiry form → Google Sheet, plus an instant email alert to the sheet owner
 * with a one-tap button to open a WhatsApp chat with the lead.
 *
 * SET-UP (one time, about 3 minutes):
 * 1. Open the enquiries Google Sheet → Extensions → Apps Script.
 * 2. Delete any code there, paste this whole file, click Save.
 * 3. Deploy → New deployment → type "Web app".
 *      Execute as: Me
 *      Who has access: Anyone
 *    Click Deploy and approve the permission prompt (it asks to edit the sheet and to send email as you).
 * 4. Copy the Web app URL (it ends in /exec) and send it to whoever maintains the website.
 *    It goes in FORM_ENDPOINT (src/config/site.ts) or the PUBLIC_FORM_ENDPOINT variable.
 *
 * If you change this code later: Deploy → Manage deployments → edit → Version "New version".
 * The /exec URL stays the same.
 */

const SHEET_NAME = 'Sheet1';
const HEADERS = [
  'Received (IST)',
  'Full name',
  'Email',
  'Phone',
  'City',
  'Preferred program',
  'Primary goal',
  'Preferred contact',
  'Message',
  'Page',
];

function doPost(e) {
  const lock = LockService.getScriptLock();
  lock.tryLock(10000);
  try {
    const p = (e && e.parameter) || {};

    // Honeypot: bots fill this hidden field. Pretend success, store nothing.
    if (p._gotcha) return json_({ ok: true });

    const name = clean_(p.name);
    const email = clean_(p.email);
    if (!name || !/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(email)) {
      return json_({ ok: false, errors: [{ message: 'Name and a valid email are required.' }] });
    }

    const sheet = SpreadsheetApp.getActiveSpreadsheet().getSheetByName(SHEET_NAME)
      || SpreadsheetApp.getActiveSpreadsheet().getSheets()[0];
    if (sheet.getLastRow() === 0) {
      sheet.appendRow(HEADERS);
      sheet.setFrozenRows(1);
      sheet.getRange(1, 1, 1, HEADERS.length).setFontWeight('bold');
    }

    sheet.appendRow([
      Utilities.formatDate(new Date(), 'Asia/Kolkata', 'yyyy-MM-dd HH:mm'),
      name,
      email,
      clean_(p.phone),
      clean_(p.city),
      clean_(p.program),
      clean_(p.goal),
      clean_(p.contact_method),
      clean_(p.message, 2000),
      clean_(p.page, 300),
    ]);
    // An alert problem must never lose the enquiry: it is already in the sheet.
    try { alertOwner_(p, name, email); } catch (mailErr) { console.error(mailErr); }
    return json_({ ok: true });
  } catch (err) {
    return json_({ ok: false, errors: [{ message: 'Server error. Please email us instead.' }] });
  } finally {
    lock.releaseLock();
  }
}

/** Emails whoever owns this script. Extra addresses: add them to the "to" line, separated by commas. */
function alertOwner_(p, name, email) {
  const phone = String(p.phone || '').trim();
  let digits = phone.replace(/\D/g, '').replace(/^00/, '');
  if (digits.length === 10 && /^[6-9]/.test(digits)) digits = '91' + digits; // Indian mobile typed without +91
  const first = name.split(' ')[0];
  const chat = digits.length >= 10
    ? 'https://wa.me/' + digits + '?text=' + encodeURIComponent('Hi ' + first + ', this is Proteinworkk. Thank you for your enquiry! ')
    : '';
  const rows = [
    ['Name', name], ['Phone', phone], ['Email', email], ['City', p.city], ['Program', p.program],
    ['Goal', p.goal], ['Reply by', p.contact_method], ['Message', p.message], ['Page', p.page],
  ].filter(function (r) { return r[1]; });
  MailApp.sendEmail({
    to: Session.getEffectiveUser().getEmail(),
    replyTo: email,
    subject: 'New website lead: ' + name.slice(0, 80),
    body: rows.map(function (r) { return r[0] + ': ' + r[1]; }).join('\n') + (chat ? '\n\nReply on WhatsApp: ' + chat : ''),
    htmlBody: '<table cellpadding="6">' + rows.map(function (r) {
      return '<tr><td><b>' + r[0] + '</b></td><td>' + esc_(r[1]) + '</td></tr>';
    }).join('') + '</table>' + (chat ? '<p><a href="' + chat + '" style="background:#25d366;color:#fff;padding:12px 20px;border-radius:8px;text-decoration:none;font-weight:bold">Reply on WhatsApp</a></p>' : ''),
  });
}

/** Run this once from the editor (Run → testAlert): it asks for the email permission and sends you a sample alert. */
function testAlert() {
  alertOwner_({ phone: '', program: 'Test', message: 'This is a test alert.' }, 'Test Lead', 'test@example.com');
}

function esc_(v) {
  return String(v).slice(0, 2000).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
}

/** Trim, cap the length, and stop spreadsheet formula injection (cells starting with = + - @). */
function clean_(v, max) {
  let s = String(v == null ? '' : v).trim().slice(0, max || 200);
  if (/^[=+\-@]/.test(s)) s = "'" + s;
  return s;
}

function json_(obj) {
  return ContentService.createTextOutput(JSON.stringify(obj)).setMimeType(ContentService.MimeType.JSON);
}
