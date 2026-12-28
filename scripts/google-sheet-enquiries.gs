/**
 * Proteinworkk enquiry form → Google Sheet.
 *
 * SET-UP (one time, about 3 minutes):
 * 1. Open the enquiries Google Sheet → Extensions → Apps Script.
 * 2. Delete any code there, paste this whole file, click Save.
 * 3. Deploy → New deployment → type "Web app".
 *      Execute as: Me
 *      Who has access: Anyone
 *    Click Deploy and approve the permission prompt (it only asks to edit this one sheet).
 * 4. Copy the Web app URL (it ends in /exec) and send it to whoever maintains the website.
 *    It goes in FORM_ENDPOINT (src/config/site.ts) or the PUBLIC_FORM_ENDPOINT variable.
 *
 * EMAIL ALERTS: every new enquiry is also emailed to ALERT_EMAIL below. After pasting this version, choose
 * "sendTestAlert" next to the Run button, click Run and approve the prompt (it asks to send email as you).
 *
 * If you change this code later: Deploy → Manage deployments → edit → Version "New version".
 * The /exec URL stays the same.
 */

/** Who gets an email for each enquiry. Separate several addresses with commas. */
const ALERT_EMAIL = 'contact@proteinworkk.com';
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
    try {
      sendAlert_(p);
    } catch (err) {
      console.error('Enquiry saved, but the email alert failed: ' + err);
    }
    return json_({ ok: true });
  } catch (err) {
    return json_({ ok: false, errors: [{ message: 'Server error. Please email us instead.' }] });
  } finally {
    lock.releaseLock();
  }
}

/** Email the enquiry to ALERT_EMAIL. Replying to the email replies to the client. */
function sendAlert_(p) {
  const line = (v, max) => String(v == null ? '' : v).replace(/\s+/g, ' ').trim().slice(0, max || 200);
  const phone = line(p.phone);
  const rows = [
    ['Name', line(p.name)],
    ['Phone', phone],
    ['Email', line(p.email)],
    ['City', line(p.city)],
    ['Program', line(p.program)],
    ['Goal', line(p.goal)],
    ['Preferred contact', line(p.contact_method)],
    ['Message', line(p.message, 2000)],
  ].filter((r) => r[1]);
  MailApp.sendEmail({
    to: ALERT_EMAIL,
    replyTo: line(p.email),
    subject: 'New website enquiry: ' + line(p.name, 80),
    body: rows.map((r) => r[0] + ': ' + r[1]).join('\n') + '\n\nAlso saved in your enquiries Google Sheet.',
  });
}

/** Run this once from the editor to approve sending email and check that the alert arrives. */
function sendTestAlert() {
  sendAlert_({ name: 'Test enquiry', email: ALERT_EMAIL.split(',')[0].trim(), phone: '+91 00000 00000', program: 'Test only', message: 'If you can read this, enquiry alerts work.' });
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
