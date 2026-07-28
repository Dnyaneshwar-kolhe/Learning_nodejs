const { Duplex } = require("stream");

// A Duplex stream is both:
// 1. Writable  -> it can receive data.
// 2. Readable  -> it can send data.
const duplex = new Duplex({

    // ==========================================================
    // Writable Side
    // ----------------------------------------------------------
    // Invoked whenever data is written to the stream using
    // duplex.write().
    //
    // Parameters:
    // - chunk    : Incoming data buffer.
    // - encoding : Character encoding (used when chunk is a string).
    // - callback : Must be called after processing is complete;
    //              otherwise the stream remains blocked.
    // ==========================================================
    write(chunk, encoding, callback) {
        console.log("You Typed:", chunk.toString());

        // Notify Node.js that writing has finished.
        callback();
    },

     // ==========================================================
    // Readable Side
    // ----------------------------------------------------------
    // Invoked when the consumer requests data from the stream.
    // Data is supplied using this.push().
    //
    // this.push(data)  -> Sends a chunk to the readable stream.
    // this.push(null)  -> Signals the end of the readable stream.
    // ==========================================================
    read(size) {
        this.push("Enter A Text.... \n");

        // No more data to read.
        this.push(null);
    }
})
// ==========================================================
// Stream Flow
// ----------------------------------------------------------
// process.stdin  -> Reads user input from the terminal.
//        │
//        ▼
// duplex (Writable side)
//   - Receives the user's input.
//   - Logs the typed text in the write() method.
//        │
//        ▼
// duplex (Readable side)
//   - Emits predefined data from the read() method.
//        │
//        ▼
// process.stdout -> Displays the readable output in the terminal.
// ==========================================================
process.stdin
    .pipe(duplex);

duplex.pipe(process.stdout);