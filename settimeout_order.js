console.log("1");
setTimeout(() => {
    console.log("2");
}, 6000);

console.log("3");

/*
1
3
2

settimeout goes to to event loop

call stack -- finsihes first
callback runs later
*/