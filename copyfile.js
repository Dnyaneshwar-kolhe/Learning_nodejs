const fs = require("fs");  // read stream

const readstream = fs.createReadStream("demo.text");

const writestream = fs.createWriteStream("copydemo.text");


readstream.on("data", (chunk) =>{
    writestream.write(chunk);  // chunk is buffer
})


readstream.on("end",() =>{
    console.log("File Copy");
})