const {default : mongoose} = require("mongoose");
const todoschema = new mongoose.schema({
    name :{
        type : String,
        required :true,
    },
    priority :{
        type : Number,
        require: true,
    },
});
mongoose
.coonect('mongodb://localhost:27017/newdb')
.then(()=>{
    app.listen(PORT,()=>{
        console.log("")
    })
})
.catch((err)=>{
    console.log(err);
})
const todomodel = mongoose.model('todos',todosschema);
module.exports = todomodel;