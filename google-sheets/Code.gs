/**
 * Rekap otomatis MathLearn PLSV ke Google Sheets.
 * Tempel seluruh isi file ini ke Extensions > Apps Script pada spreadsheet rekap,
 * lalu Deploy > New deployment > Web app (Execute as: Me, Who has access: Anyone).
 *
 * Lembar "Rekap"   : satu baris per siswa (diperbarui otomatis, selalu nilai terbaru).
 * Lembar "Riwayat" : setiap pengiriman dicatat (berguna untuk analisis penelitian).
 */
const SHEET_REKAP = 'Rekap';
const SHEET_RIWAYAT = 'Riwayat';
const HEADERS = ['Terakhir diperbarui', 'Nama', 'Kelas', 'Penemuan konsep', 'Latihan (%)', 'Evaluasi (%)',
  'Tuntas (KKM 75)', 'Bintang game', 'Game level 1', 'Game level 2', 'Game level 3', 'Refleksi siswa', 'Kunci siswa',
  'Evaluasi percobaan pertama (%)', 'Jumlah percobaan evaluasi'];
const KEY_COL = 13; // kolom 'Kunci siswa'

function doPost(e) {
  const lock = LockService.getScriptLock();
  lock.waitLock(20000);
  try {
    const d = JSON.parse(e.postData.contents);
    if (!d.nama || !d.kelas) return out({ ok: false, error: 'Nama/kelas kosong' });
    const key = [d.deviceId, d.nama, d.kelas].map(v => String(v || '').trim().toLowerCase()).join('|');
    const row = [new Date(), clean(d.nama), clean(d.kelas), clean(d.materi), num(d.latihan), num(d.evaluasi),
      clean(d.tuntas), num(d.bintang), clean(d.game1), clean(d.game2), clean(d.game3), clean(d.refleksi), key,
      num(d.evaluasiPertama), num(d.percobaanEvaluasi)];

    const ss = SpreadsheetApp.getActiveSpreadsheet();
    const rekap = sheet(ss, SHEET_REKAP);
    const last = rekap.getLastRow();
    const keys = last > 1 ? rekap.getRange(2, KEY_COL, last - 1, 1).getValues().map(r => r[0]) : [];
    const i = keys.indexOf(key);
    if (i >= 0) rekap.getRange(i + 2, 1, 1, row.length).setValues([row]);
    else rekap.appendRow(row);
    sheet(ss, SHEET_RIWAYAT).appendRow(row);
    return out({ ok: true });
  } catch (err) {
    return out({ ok: false, error: String(err) });
  } finally {
    lock.releaseLock();
  }
}

function doGet() {
  return out({ ok: true, pesan: 'Rekap MathLearn PLSV aktif.' });
}

function sheet(ss, name) {
  let sh = ss.getSheetByName(name);
  if (!sh) {
    sh = ss.insertSheet(name);
    sh.appendRow(HEADERS);
    sh.setFrozenRows(1);
    sh.getRange(1, 1, 1, HEADERS.length).setFontWeight('bold');
  } else if (sh.getLastColumn() < HEADERS.length) {
    // Lembar lama: tambahkan judul kolom baru di sebelah kanan
    sh.getRange(1, 1, 1, HEADERS.length).setValues([HEADERS]).setFontWeight('bold');
  }
  return sh;
}

// Cegah teks siswa terbaca sebagai rumus spreadsheet, dan batasi panjangnya.
function clean(v) {
  let s = String(v == null ? '' : v).slice(0, 1000);
  if (/^[=+\-@]/.test(s)) s = "'" + s;
  return s;
}
function num(v) {
  const n = Number(v);
  return v === '' || v == null || !isFinite(n) ? '' : n;
}
function out(obj) {
  return ContentService.createTextOutput(JSON.stringify(obj)).setMimeType(ContentService.MimeType.JSON);
}
