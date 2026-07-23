const http = require("http");
const fs = require("fs");

const server = http.createServer((req, res) => {

    if (req.url === "/video") {

        res.writeHead(200, {
            "content-type": "video/mp4"
        });

        const readstream = fs.createReadStream("sample.mp4", {
            highWaterMark: 64 * 1024
        });

        readstream.on("data", (chunk) => {
            console.log("Chunk received");
            console.log("Chunk size:", chunk.length, "bytes");
            console.log("Is Buffer?", Buffer.isBuffer(chunk));
            console.log("------------------------------");
        });

        readstream.pipe(res);

    } 
    
    else {

        res.writeHead(200, {
            "content-type": "text/html"
        });

        res.end(`
            <h2>Video Streaming Buffer Way</h2>

            <video controls width="600">
                <source src="/video" type="video/mp4">
            </video>
        `);
    }

});


server.listen(3001, () => {
    console.log("Server Running at http://localhost:3001");
});