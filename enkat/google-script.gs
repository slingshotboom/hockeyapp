// Tar emot enkätsvar i ett Google-kalkylark. Se README.md.
// Kör "installera" en gång. Adminkoden hamnar i fliken Admin.
var KOL = ['tid', 'enkat', 'id', 'q1', 'q2', 'q3', 'q4', 'q5', 'q6', 'q7', 'q8', 'q9', 'q10'];

function installera() {
  var p = PropertiesService.getScriptProperties(), ss = SpreadsheetApp.getActiveSpreadsheet();
  p.setProperty('ark', ss.getId());
  if (!p.getProperty('kod')) p.setProperty('kod', Utilities.getUuid().replace(/-/g, '').slice(0, 12));
  var s = ss.getSheetByName('Svar') || ss.insertSheet('Svar');
  if (s.getLastRow() === 0) s.appendRow(KOL);
  s.getRange('A:M').setNumberFormat('@');
  var a = ss.getSheetByName('Admin') || ss.insertSheet('Admin');
  a.getRange('A1:B1').setNumberFormat('@').setValues([['Adminkod', p.getProperty('kod')]]);
}

function doPost(e) {
  try { return ut(hantera(JSON.parse(e.postData.contents))); }
  catch (x) { return ut({ ok: false, fel: 'fel' }); }
}

function ut(o) {
  return ContentService.createTextOutput(JSON.stringify(o)).setMimeType(ContentService.MimeType.JSON);
}

function ark() {
  var id = PropertiesService.getScriptProperties().getProperty('ark');
  return SpreadsheetApp.openById(id).getSheetByName('Svar');
}

function hantera(d) {
  if (d.typ === 'admin') return admin(d);
  if (d.typ !== 'svar' || !/^[a-f0-9]{24}$/.test(d.id) || !/^[a-z0-9-]{1,40}$/.test(d.enkat)) return { ok: false, fel: 'fel' };
  var rad = [Utilities.formatDate(new Date(), 'Europe/Stockholm', 'yyyy-MM-dd'), d.enkat, d.id], svarat = false;
  for (var i = 1; i <= 10; i++) {
    var v = (d.svar || {})['q' + i];
    v = typeof v === 'string' ? v.slice(0, 600) : '';
    if (v) svarat = true;
    rad.push(/^[=+\-@]/.test(v) ? ' ' + v : v); // så att svar aldrig körs som formler
  }
  if (!svarat) return { ok: false, fel: 'tomt' };
  var l = LockService.getScriptLock();
  l.waitLock(15000);
  try {
    var s = ark(), rader = s.getDataRange().getValues();
    if (rader.length > 1000) return { ok: false, fel: 'fullt' };
    for (var j = 1; j < rader.length; j++) if (rader[j][2] === d.id) return { ok: true };
    s.appendRow(rad);
    SpreadsheetApp.flush();
  } finally { l.releaseLock(); }
  return { ok: true };
}

function admin(d) {
  var c = CacheService.getScriptCache(), fel = Number(c.get('fel') || 0);
  if (fel >= 20) return { ok: false, fel: 'last' };
  var kod = PropertiesService.getScriptProperties().getProperty('kod');
  if (!kod || d.kod !== kod) { c.put('fel', String(fel + 1), 600); return { ok: false, fel: 'kod' }; }
  var svar = ark().getDataRange().getValues().slice(1).filter(function (r) { return r[1] === d.enkat; }).map(function (r) {
    var o = {};
    for (var i = 1; i <= 10; i++) if (r[i + 2] !== '') o['q' + i] = String(r[i + 2]).trim();
    return o;
  });
  return { ok: true, svar: svar };
}
