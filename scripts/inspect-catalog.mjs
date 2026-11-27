import readXlsxFile from 'read-excel-file/node';

const filePath = process.argv[2];
if (!filePath) throw new Error('Usage: node scripts/inspect-catalog.mjs <catalog.xlsx>');

async function run() {
  const sheets = await readXlsxFile(filePath, { getSheets: true });
  console.log('Total sheets:', sheets.length);
  for (const s of sheets) {
    console.log('\n============================================================');
    console.log(`SHEET: "${s.sheet}" — Total rows: ${s.data.length}`);
    console.log('============================================================');
    if (s.data.length > 0) {
      const headers = s.data[0];
      console.log('Headers (' + headers.length + ' cols):');
      console.log(headers);
      console.log('\nSample rows:');
      for (let i = 1; i <= Math.min(3, s.data.length - 1); i++) {
        console.log(`\n--- Row ${i} ---`);
        const row = s.data[i];
        headers.forEach((h, idx) => {
          if (row[idx] !== null && row[idx] !== undefined && row[idx] !== '') {
            console.log(`  ${h}: ${row[idx]}`);
          }
        });
      }
    }
  }
}

run().catch((error) => {
  console.error(error);
  process.exitCode = 1;
});
