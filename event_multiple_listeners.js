const EventEmitter = require("events");


const emitter = new EventEmitter();

emitter.on("order", () =>{
    console.log("order recived");
});

emitter.on("order",()=>{
    console.log("peparing");
})


emitter.emit("order");

// one event can have multiple listeners when the event emitted , all listeners register for that event are executed