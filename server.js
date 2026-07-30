const http = require("http");
const fs = require("fs");

// Read users
function readUser() {
    return JSON.parse(fs.readFileSync("users.json", "utf8"));
}

// Write users
function writeUser(users) {
    fs.writeFileSync("./users.json", JSON.stringify(users, null, 2));
}

// Create HTTP server
const server = http.createServer((req, res) => {
    const { method, url } = req;

    res.setHeader("Content-Type", "application/json");

    // GET - All Users
    if (method === "GET" && url === "/users") {
        const users = readUser();
        return res.end(JSON.stringify(users));
    }

    // GET - User by ID
    else if (method === "GET" && url.startsWith("/users/")) {
        const id = parseInt(url.split("/")[2]);
        const users = readUser();

        const user = users.find(u => u.id === id);

        if (!user) {
            res.statusCode = 404;
            return res.end(JSON.stringify({ message: "User Not Found" }));
        }

        return res.end(JSON.stringify(user));
    }

    // POST - Add User
    else if (method === "POST" && url === "/users") {
        let body = "";

        req.on("data", chunk => {
            body += chunk;
        });

        req.on("end", () => {
            const users = readUser();
            const newUser = JSON.parse(body);


            const nextId = users.length > 0  ? Math.max(...users.map(u => u.id)) + 1 : 1;

            newUser.id = nextId;
            users.push(newUser);
            writeUser(users);
          
            res.statusCode = 201;
            return res.end(JSON.stringify(newUser));

        })

    }
});

server.listen(3002, () => {
    console.log("Server running at http://localhost:3002/users");
});