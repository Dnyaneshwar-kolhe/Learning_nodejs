const fs = require("fs");

console.log("Start");

fs.readFile("demo.text" , "utf-8", () =>{
    console.log("file read completed");
})


console.log("End");



/*
Start
end
file read completed

note:- file read happens in backgound 
node does not wait 
callback later 

non bloacking
*/