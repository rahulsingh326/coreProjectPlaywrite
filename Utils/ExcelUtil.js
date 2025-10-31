const ExcelJS = require('exceljs');
const path = require('path');
const fs = require('fs');

class ExcelUtil {
  constructor(fileName = 'TestData.xlsx') {
    // Automatically resolve file from current working directory
    this.filePath = path.join(process.cwd(), fileName);

    if (!fs.existsSync(this.filePath)) {
      throw new Error(`Excel file not found at path: ${this.filePath}`);
    }
  }

  // Load workbook and return the given sheet
  async loadSheet(sheetName) {
    const workbook = new ExcelJS.Workbook();
    await workbook.xlsx.readFile(this.filePath);
    const sheet = workbook.getWorksheet(sheetName);
    if (!sheet) throw new Error(`Sheet "${sheetName}" not found in ${this.filePath}`);
    return sheet;
  }

  
  async getDataByTag(sheetName, tagValue, columnName) {
    const sheet = await this.loadSheet(sheetName);
    const headerRow = sheet.getRow(1);
    const columnCount = headerRow.cellCount;

    
    let targetColIndex = null;
    for (let i = 1; i <= columnCount; i++) {
      const cellValue = headerRow.getCell(i).value;
      if (cellValue && cellValue.toString().trim() === columnName) {
        targetColIndex = i;
        break;
      }
    }
    if (!targetColIndex) throw new Error(`Column "${columnName}" not found!`);

    let targetRow = null;
    sheet.eachRow((row) => {
      const tagCell = row.getCell(1).value;
      if (tagCell && tagCell.toString().trim() === tagValue) {
        targetRow = row;
      }
    });
    if (!targetRow) throw new Error(`Tag "${tagValue}" not found!`);

  
    const value = targetRow.getCell(targetColIndex).value;
    return value ? value.toString().trim() : null;
  }
}

module.exports = { ExcelUtil };

