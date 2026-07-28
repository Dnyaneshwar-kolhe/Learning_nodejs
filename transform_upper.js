const { Transform } = require("stream");

// K3B --> Real life use Database 


// Import the Transform stream class from the Node.js stream module.

// Create a Transform stream.
// A Transform stream reads incoming data, modifies it, and passes the transformed
// data to the next stream in the pipeline.
const upperCaseStream = new Transform({
    transform(chunk, encoding, callback) {
        // Convert the incoming chunk (Buffer) to a string,
        // transform it to uppercase, and send it to the next stream.
        const result = chunk.toString().toUpperCase();
        callback(null, result);
    }
});

// Stream pipeline:
// stdin (input from keyboard)
//      ↓
// Transform stream (convert text to uppercase)
//      ↓
// stdout (display transformed output in the terminal)
console.log("Enter A Text : ");
process.stdin
    .pipe(upperCaseStream)
    .pipe(process.stdout);