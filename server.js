const express = require("express");

const app = express();
const PORT = 3000;

app.use(express.json());
app.use(express.static(__dirname));

app.get("/", (req, res) => {
    res.sendFile(__dirname + "/index.html");
});

app.get("/test", (req, res) => {
    res.send("TEST WORKING");
});

app.post("/login", (req, res) => {
    const { username, password } = req.body;

    if (username === "yash" && password === "1234") {
        res.json({
            success: true,
            message: "Login Successful!"
        });
    } else {
        res.json({
            success: false,
            message: "Invalid Username or Password!"
        });
    }
});

app.post("/signup", (req, res) => {
    res.json({
        success: true,
        message: "Account Created Successfully!"
    });
});

app.listen(PORT, () => {
    console.log(`Server running on http://localhost:${PORT}`);
});