const http = require("http");
const url = require("url");

const server = http.createServer((req, res) => {
    const q = url.parse(req.url, true);
  
    if (q.pathname == "/") {
        res.setHeader("Content-Type", "text/html")
        res.write(`
            <h2>Registration Form</h2>
            <form action="/validate">
                Name: <input name="name"><br><br>
                Email: <input name="email"><br><br>
                Password: <input name="password"><br><br>
                Phone: <input name="phone"><br><br>
                <button type="submit">Submit</button>
            </form>
        `);
        res.end();
    }
    else if (q.pathname == "/validate") {

        let name = q.query.name;
        let email = q.query.email;
        let password = q.query.password;
        let phone = q.query.phone;

        if (name == "") {
            res.write("Name is required");
        }
        else if (!email.includes("@")) {
            res.write("Invalid Email");
        }
        else if (password.length < 6) {
            res.write("Password must be at least 6 characters");
        }
        else if (phone.length != 10 || isNaN(phone)) {
            res.write("Invalid Phone Number");
        }
        else {
            res.write("Validation Successful");
        }
        res.end();
    }
});

server.listen(3000, () => {
    console.log("Server running");
});