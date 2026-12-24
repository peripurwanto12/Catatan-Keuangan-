function doGet() {
  return HtmlService.createHtmlOutputFromFile('index')
    .setTitle('Catatan Keuangan Harian')
    .addMetaTag('viewport', 'width=device-width, initial-scale=1');
}

function getSheet() {
  const ss = SpreadsheetApp.getActiveSpreadsheet();
  return ss.getSheetByName('Transaksi');
}

function tambahTransaksi(data) {
  const sheet = getSheet();
  sheet.appendRow([
    data.tanggal,
    data.jenis,
    data.kategori,
    data.keterangan,
    Number(data.nominal)
  ]);
  return ambilData();
}

function ambilData() {
  const sheet = getSheet();
  const rows = sheet.getDataRange().getValues();
  
  let listTransaksi = [];

  for (let i = 1; i < rows.length; i++) {
    const row = rows[i];
    if (!row[0]) continue;

    let tgl = row[0] instanceof Date 
      ? Utilities.formatDate(row[0], Session.getScriptTimeZone(), 'yyyy-MM-dd') 
      : String(row[0]);
    
    listTransaksi.push({
      rowIndex: i + 1,
      tanggal: tgl,
      jenis: row[1],
      kategori: row[2] || 'Lainnya',
      keterangan: row[3] || '',
      nominal: Number(row[4]) || 0
    });
  }

  // Urutkan dari yang terbaru
  listTransaksi.reverse();
  return listTransaksi;
}

function hapusTransaksi(rowIndex) {
  const sheet = getSheet();
  sheet.deleteRow(rowIndex);
  return ambilData();
}
