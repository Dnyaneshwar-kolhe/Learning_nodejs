const http = require("http");

const server = http.createServer((req,res) => {
    res.writeHead(200,{
        "content-type" : "text/plain"
    });
    res.end("Welcome to Node HTTP");
});

server.listen(8000,()=>{
    console.log("Server Listing On port 8000 on http://localhost:8000");
})