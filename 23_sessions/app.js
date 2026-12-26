const path = require("path");
const express = require("express");
const app = express();
const PORT = 4444;
const Cookies = require("cookies");

const key = ["my-secret-key"];

app.set("view engine", "hbs");
app.use(express.urlencoded({ extended: true }));
app.use(express.json());
app.use(express.static(path.join(__dirname, "public")));

app.get("/", (req, res) => {
    const cookie = new Cookies(req, res, { keys: key });

    let name = cookie.get("name");

    if (!name) {
        return res.redirect("/login");
    }
    res.send(`Welcome to application ${name}`);
});

app.get("/app", (req, res) => {
    let { name } = req.query;

    if (!name || !name.trim()) {
        return res.send("Please send your name");
    }
    const cookie = new Cookies(req, res, { keys: key });
    cookie.set("name", name);

    res.redirect("/");
});

app.get("/login", (req, res) => {
    res.send("Welcome to login page");
});

app.listen(PORT, () => {
    console.log(`http://localhost:${PORT}`);
});