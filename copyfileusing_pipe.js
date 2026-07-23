const fs = require("fs");  // read stream

const readstream = fs.createReadStream("demo.text");

const writestream = fs.createWriteStream("copydemo2.text");

// pipe read stream into write stream

readstream.pipe(writestream);

console.log("File Copy Using Pipe");