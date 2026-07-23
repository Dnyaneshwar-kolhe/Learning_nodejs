const fs = require("fs");


const readstream = fs.createReadStream("demo.text" ,{
    highWaterMark:50,
    encoding:"utf8"
});

console.log("Reading file in chunks");

readstream.on("data", (chunk)=>{
    console.log("chunk recived");
    console.log(chunk);
    console.log("---------");
})


readstream.on("end" ,() =>{
    console.log("File Reading Completed");
});


// chunk is doing buffer work 