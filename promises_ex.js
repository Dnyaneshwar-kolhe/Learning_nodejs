const task = new Promise((resolve,reject)=>{
    let success = true;
    if(success){
        resolve("Task Completed")
    }
    else{
        reject("failed")
    }
})


task
    .then(result => console.log(result))
    .catch(error => console.log(error));

/*

Task Completed

promise represent future result

.then() -> success
.catch() -> error

promise handle async results cleanly
*/