setTimeout(() => {
   console.log("Task1"); 
   setTimeout(()=>{
   console.log("Task2");
   
   setTimeout(()=>{
    console.log("Task3");
 
    
    },1000);
   },1000);
}, 1000);


/*
callback inside another callback  --> not going to mostly use

to many nested callbacks creates callback hell
*/