const express = require("express");
const app = express();
const path = require("path");
const PORT = 4444;

app.set("view engine ","hbs");
app.use(express.urlencoded({extended:true}));
app.use(express.json());
app.use(express.static(path.join(__dirname,"pub")));

let mytodos =["dance"];

app.post("/mytodos",(req,res)=>{
    const {name} = req.body;
    mytodos.push(name);
    res.redirect("/");
});

app.listen(PORT,()=>{
    console.log(`http://localhost`+PORT)
})