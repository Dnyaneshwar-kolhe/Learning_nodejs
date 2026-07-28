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
        console.log("Client Says...:", chunk.toString());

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
        this.push("Server Says....: Hello Client\n");

        // No more data to read.
        this.push(null);
    }
});

// Write data into the writable side of the Duplex stream.
duplex.write("Hlo Server");

// Pipe the readable side of the Duplex stream to another writable
// stream.
//
// Note:
// process.stdin is a Readable stream, so piping TO it is incorrect.
// Typically you would pipe to process.stdout:
//
// duplex.pipe(process.stdout);
//
// Using process.stdin here will throw an error because stdin
// cannot receive piped output.
duplex.pipe(process.stdin);