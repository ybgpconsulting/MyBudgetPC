import readXlsxFile from 'read-excel-file/node';

const filePath = process.argv[2];
if (!filePath) throw new Error('Usage: node scripts/analyze-catalog.mjs <catalog.xlsx>');

async function analyze() {
  const sheets = await readXlsxFile(filePath, { getSheets: true });

  const catSheet = sheets.find(s => s.sheet === 'Website Catalogue');
  const unitSheet = sheets.find(s => s.sheet === 'Inventory Units');
  const readmeSheet = sheets.find(s => s.sheet === 'Read Me');

  console.log('=== READ ME ===');
  for (const row of readmeSheet.data) {
    console.log(`${row[0]}: ${row[1]}`);
  }

  console.log('\n=== WEBSITE CATALOGUE STATS ===');
  console.log(`Total rows: ${catSheet.data.length - 1}`);
  const catHeaders = catSheet.data[0];
  const catRows = catSheet.data.slice(1).map(row => {
    const obj = {};
    catHeaders.forEach((h, i) => { obj[h] = row[i]; });
    return obj;
  });

  const brands = new Set();
  const categories = new Set();
  const productTypes = new Set();
  const processors = new Set();
  const rams = new Set();
  const storages = new Set();
  const conditions = new Set();
  const prices = [];

  catRows.forEach(r => {
    if (r['Brand']) brands.add(r['Brand']);
    if (r['Category']) categories.add(r['Category']);
    if (r['Product Type']) productTypes.add(r['Product Type']);
    if (r['Processor']) processors.add(r['Processor']);
    if (r['RAM']) rams.add(r['RAM']);
    if (r['Storage']) storages.add(r['Storage']);
    if (r['Condition']) conditions.add(r['Condition']);
    if (r['Price (INR)'] != null) prices.push(r['Price (INR)']);
  });

  console.log('Brands:', Array.from(brands));
  console.log('Categories:', Array.from(categories));
  console.log('Product Types:', Array.from(productTypes));
  console.log('RAM values:', Array.from(rams));
  console.log('Storage values:', Array.from(storages));
  console.log('Conditions:', Array.from(conditions));
  console.log('Prices count with non-null value:', prices.length);

  console.log('\n=== ALL 44 ROWS SUMMARY ===');
  catRows.forEach((r, idx) => {
    console.log(`[#${idx + 1}] SKU: ${r['SKU']} | Name: "${r['Product Name']}" | Brand: ${r['Brand']} | Model: "${r['Model']}" | Cat: ${r['Category']} | CPU: ${r['Processor']} | RAM: ${r['RAM']} | Storage: ${r['Storage']} | Display/Feat: ${r['Display / Features']} | Graphics: ${r['Graphics']} | Price: ${r['Price (INR)']} | Avail: ${r['Availability']}`);
  });

  console.log('\n=== INVENTORY UNITS STATS ===');
  const unitHeaders = unitSheet.data[0];
  const unitRows = unitSheet.data.slice(1).map(row => {
    const obj = {};
    unitHeaders.forEach((h, i) => { obj[h] = row[i]; });
    return obj;
  });
  console.log(`Total unit rows: ${unitRows.length}`);
  unitRows.slice(0, 10).forEach(u => {
    console.log(`SKU: ${u['SKU']} | StockTag: ${u['Stock Tag']} | Serial: ${u['Serial Number']} | Cond: ${u['Actual Unit Condition']} | Cost: ${u['Purchase Cost (INR)']} | Price: ${u['Selling Price (INR)']} | Status: ${u['Status']}`);
  });
}

analyze().catch((error) => {
  console.error(error);
  process.exitCode = 1;
});
