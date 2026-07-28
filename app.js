const fs = require("fs");
const readline = require("readline");

const rl = readline.createInterface({
    input: process.stdin,
    output: process.stdout
});

let users = require("./users.json");

rl.question("Enter your name: ", (name) => {

    let user = {
        id: users.length + 1,
        name: name
    };

    users.push(user);

    fs.writeFileSync(
        "users.json",
        JSON.stringify(users, null, 2)
    );

    console.log("User added!");

    rl.close();
});