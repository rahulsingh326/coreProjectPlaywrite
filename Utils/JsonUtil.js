const fs = require('fs');
const path = require('path');

class JsonUtil {
  constructor(fileName) {
    const filePath = path.join(process.cwd(), fileName);
    if (!fs.existsSync(filePath)) {
      throw new Error(`JSON file not found at path: ${filePath}`);
    }
    this.filePath = filePath;
  }

  // Reads and parses JSON
  readJson() {
    const raw = fs.readFileSync(this.filePath, 'utf-8');
    return JSON.parse(raw);
  }

  // Fetch value using dot notation (supports deep nested)
  getValueByPath(pathString) {
    const data = this.readJson();
    return pathString.split('.').reduce((obj, key) => {
      // If key contains array index like items[0]
      const match = key.match(/^(\w+)\[(\d+)\]$/);
      if (match) {
        const [, arrKey, index] = match;
        return obj && obj[arrKey] ? obj[arrKey][Number(index)] : undefined;
      }
      return obj ? obj[key] : undefined;
    }, data);
  }

  // For test-data style JSON: find row by "tag" and return column value
  getDataByTag(tag, key) {
    const data = this.readJson();
    const record = Array.isArray(data)
      ? data.find(row => row.tag === tag)
      : data[tag];
    return record ? record[key] : undefined;
  }

  // Returns total records if JSON is array
  getRecordCount() {
    const data = this.readJson();
    return Array.isArray(data) ? data.length : 0;
  }
}

module.exports = { JsonUtil };

