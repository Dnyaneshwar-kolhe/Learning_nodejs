const EventEmitter = require("events");


const emitter = new EventEmitter();

emitter.on("payment", () =>{
    console.log("paymet done")
})


// Emit event after 5 second
setTimeout(()=>{
    emitter.emit("payment")
},5000)