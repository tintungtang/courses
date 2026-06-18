declare const require: (moduleName: string) => any;
declare const __dirname: string;

const fs = require('fs');
const path = require('path');

const filePath = path.join(__dirname, 'package.json');
const fileContents = fs.readFileSync(filePath, 'utf8');

console.log(fileContents);
