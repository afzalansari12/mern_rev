const path = require("path");
const express = require("express");
const app = express();
const PORT = 4444;

app.set("view engine", "hbs");
app.use(express.urlencoded({extended : true}));
app.use(express.json());
app.use(express.static(path.join(__dirname,"pub")));

let todos = ["dance", " sing","cricket"];

app.get("/",(req,res)=>{
    res.render("index",{
        title:"My Todo application",
        todos,
    });
});

app.get('/decrease/:name',(res,req)=>{
    const {name} = req.params;
    let i = todos.findIndex(item=> item == name);

    if(i < todos.length -1){
        [todos[i], todos[i+1] = todos[i+1],todos[i]];hb         
    }
    res.redirect('/');
})


app.get('/increase/:name',(res,req)=>{
    const {name} = req.params;
    let i = todos.findIndex(item=> item == name);

    if(i > 0){
        [todos[i], todos[i+1] = todos[i+1],todos[i]];hb         
    }
    res.redirect('/');
})

app.get("/delete-todo/:name",(res,req)=>{
    const {name} = req.params;
    todos = todos.filter(item=> item!==name);
  
    res.redirect('/');
})

app.post("/todos",(req,res)=>{
    const {name} = req.body;
    todos.push(name);
    res.redirect("/");
});

app.listen(PORT,()=>{
    console.log(`http://localhost:`+PORT);
})