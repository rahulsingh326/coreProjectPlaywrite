const fs = require('fs');
const path = require('path');
const { parse } = require('csv-parse/sync');

class CsvUtil {
  constructor(fileName) {
    // use current working directory
    this.filePath = path.join(process.cwd(), fileName);
    if (!fs.existsSync(this.filePath)) {
      throw new Error(`CSV file not found: ${this.filePath}`);
    }
  }

  // Read CSV as array of objects
  readCsv() {
    const raw = fs.readFileSync(this.filePath, 'utf8');
    const records = parse(raw, {
      columns: true,        // use first row as headers
      skip_empty_lines: true,
      trim: true
    });
    return records;
  }

  // Get a specific row by tag value
  getDataByTag(tag) {
    const data = this.readCsv();
    return data.find(row => row.tag === tag);
  }

  // Get number of records
  getRowCount() {
    const data = this.readCsv();
    return data.length;
  }
}

module.exports = { CsvUtil };
