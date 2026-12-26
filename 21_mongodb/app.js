const path = require("path");
const express = require("express");
const app = express();
const PORT = 4444;

app.set("view engine", "hbs");
app.use(express.urlencoded({extended : true}));
app.use(express.json());
app.use(express.static(path.join(__dirname,"public")));

// let todos = ["dance", " sing","cricket"];
app.get("/",async (req,res,next)=>{
    try{

        let todos = await gettodos();
        console.log(todos);
        res.render("index",{
            todos,
        });
    } catch (error){
        next(error);
    }
});

app.post("/add-todo",async(res, req,next)=>{
    try{
        const {todo} = req.body;
        await addtodo(todo);
        res.redirect("/");
    } catch (error){
        next(error);
    }
});

app.get("/delete-todo/:id", async (req,res,next)=>{
    try {
        const {id} = req.params;
        await deletetodo(id);
        res.redirect("/");
    } catch (error) {
        next(error);
    }
});

app.post('/update-todo/:id', async(res,req, next)=>{
    try {
        const {id} = req.params;
        await deletetodo(id);

        res.redirect('/');
    } catch (error) {
        next(error);
    }
})


app.post("/update-todo/:id", async (req, res, next) => {
    try {
      const { id } = req.params;
      const { name } = req.body;
      await updateTodo(id, name);
      res.redirect("/");
    } catch (error) {
      next(error);
    }
  });
  
  app.get("/increase-todo/:id", async (req, res, next) => {
    try {
      const { id } = req.params;
      await increasePriority(id);
      res.redirect("/");
    } catch (error) {
      next(error);
    }
  });
  
  app.get("/decrease-todo/:id", async (req, res, next) => {
    try {
      const { id } = req.params;
      await decreasePriority(id);
      res.redirect("/");
    } catch (error) {
      next(error);
    }
  });
  
  app.use((error, req, res, next) => {
    res.render("error", {
      message: error.message,
    });
  });
  
  app.listen(PORT, () => {
    console.log(`http://localhost:` + PORT);
  });