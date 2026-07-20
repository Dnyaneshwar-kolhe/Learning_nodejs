// import the built in file system module
//fs module is used to work with files in node js
const { log } = require('console');
const fs = require('fs');

fs.writeFileSync('demo.text','Hello its Kaustubh and i want to say sry to my madam ji');

const data = fs.readFileSync('demo.text','utf-8');


//utf-8  read this file and give me the result as nomral redable text
console.log(data);


//Note:- Sync means Node.js wait that file operation to finish before to moving to next line