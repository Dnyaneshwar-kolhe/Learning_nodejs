// async --> function asyncronous

// await --> wait until promise completed 
// but here nodejs will not block



function doTask(){
    return new Promise(resolve =>{
        setTimeout(()=>{
            resolve("task finished")
        },3000)
    })
}

async function runTask(){
    const result = await doTask();
    console.log(result);
}

runTask();



/*
await wait for promise so code looks synronous
still non-blocking

Async/Await is cleaner than promises

*/