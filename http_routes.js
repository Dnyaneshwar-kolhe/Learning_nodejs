const http = require("http");

const server = http.createServer((req,res) =>{
    if(req.url === "/"){
        res.end("this is home page");
    }
    else if(req.url === "/about"){
        res.end("This is about page")
    }
})

server.listen(8002,()=>{
    console.log("Server Listing On port 8002 on http://localhost:8002");
})