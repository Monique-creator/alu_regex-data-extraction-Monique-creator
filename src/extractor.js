// extractor.js
// Simple regex-based data extraction with security awareness

const fs = require("fs");

// regex patterns
const patterns = {
  email: /\b[A-Za-z0-9._%+-]+@[A-Za-z0-9.-]+\.[A-Z|a-z]{2,}\b/g,
  url: /https?:\/\/[^\s]+/g,
  phone: /(\(\d{3}\)\s?\d{3}-\d{4}|\d{3}[-.]\d{3}[-.]\d{4})/g,
  creditCard: /\b\d{4}[- ]?\d{4}[- ]?\d{4}[- ]?\d{4}\b/g,
  time: /\b((1[0-2]|0?[1-9]):[0-5][0-9]\s?(AM|PM)|([01]?[0-9]|2[0-3]):[0-5][0-9])\b/g,
  htmlTag: /<[^>]+>/g,
  hashtag: /#[A-Za-z0-9_]+/g,
  currency: /\$\d{1,3}(,\d{3})*(\.\d{2})?/g,
  unsafe: /(script|DROP\s+TABLE|SELECT\s+\*|INSERT\s+INTO)/gi
};

// mask sensitive data
function maskData(type, value) {
  if (type === "email") {
    const [name, domain] = value.split("@");
    return name[0] + "***@" + domain;
  }
  if (type === "creditCard") {
    return "****-****-****-" + value.slice(-4);
  }
  return value;
}

// read input file
const inputText = fs.readFileSync("./samples/input.txt", "utf8");

// extract data
let results = {};
for (let key in patterns) {
  const found = inputText.match(patterns[key]) || [];
  results[key] = found.map(v => maskData(key, v));
}

// write output to file
fs.writeFileSync("./samples/output.json", JSON.stringify(results, null, 2));

console.log("Extraction complete. See samples/output.json");

