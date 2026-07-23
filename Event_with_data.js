// for example for this order place --- like zomato


const EventEmitter = require("events");


const emitter = new EventEmitter();

// listen for orderplaced event
// listner recives order data

emitter.on("orderPlaced", (customerName,product,price)=>{
    console.log("New Order Recived");
    console.log("Customer :", customerName);
    console.log("Product :",product);
    console.log("Price :",price);
})


// coustomer place and order
// emit the event with order data
emitter.emit("orderPlaced", "Kaustubh","Laptop",183000);


