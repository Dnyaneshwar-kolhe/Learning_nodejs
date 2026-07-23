// //  import -- EventEmitter Class
// //  events -- node js core module
// //  EventEmitter Class -- wants event functionally

// const EventEmitter = require("events");


// const emitter = new EventEmitter();

// //  .on  -> Whenever the "Hello" Events happens, executes this call back funciton
// emitter.on("Hello",()=>{
//     console.log("How Are You ");
// })


// //emits means trigger / fire events
// emitter.emit("Hello");


// 2nd Example  --> real time example

const EventEmitter = require("events");  // EventEmitter is a bell system
// so we have to install the system
// const bell = new EventEmitter(); // Install bell  --  Execute 1 

bell.on("Ring", ()=>{  //  -- Execute 3
    console.log("Door open");  // when the bell rings the door will be open
})


bell.emit("Ring") // press bell   -- Execute 2


