const express= require("express");
const app = express();
const mongoose  = require("mongoose");
const path = require("path");
const methodOverride = require("method-override");

app.set("views",path.join(__dirname,"views"));
app.set("view engine","ejs");
app.use(express.static(path.join(__dirname,"public")));
app.use(express.urlencoded({extended:true}));
app.use(methodOverride("_method"));

const Chat= require("./models/chat.js");


main().then((res)=>{
    console.log("connection succesful");
})
.catch(err => console.log(err));

async function main() {
  await mongoose.connect('mongodb://127.0.0.1:27017/whatapp');
}
const chat1 = new Chat({
   from:"sneha",
    to:"Aaishis",
    msg:"hii bestie..",
    Created_at:new Date(),
});
chat1.save().then((res) => console.log("Saved chat:", res));
//index route
app.get("/chats",async(req,res)=>{
    let chats = await Chat.find();
    console.log(chats);
    res.render("index.ejs",{chats});
});
app.get("/chats/new",(req,res)=>{
    res.render("new.ejs");
});
app.post("/chats",(req,res)=>{
    let {from,to,msg}= req.body;
    let newChat = new Chat({
        from:from,
        to:to,
        msg:msg,
        Created_at:new Date(),
    });
    newChat.save().then(res=>{console.log(res)}).catch(err => {console.log(err)});
    res.redirect("/chats");
});
//edit route
app.get("/chats/:id/edit", async(req,res)=>{
    let {id}=req.params;
    let chat = await Chat.findById(id);
    res.render("edit.ejs",{chat});

});
//update route
app.put("/chats/:id",async(req,res)=>{
    let {id}=req.params;
    let {msg:newMsg}=req.body;
    let newchat= await Chat.findByIdAndUpdate(id,{msg: newMsg},{runValidators:true},{required:true});
    res.redirect("/chats");
});
//Delete route
app.delete("/chats/:id",async(req,res)=>{
    let {id}=req.params; 
    let deletedchat= await  Chat.findByIdAndDelete(id);
    console.log(deletedchat);
    res.redirect("/chats");
});

app.get("/",(req,res)=>{
    res.send("root is working");
});
app.listen("3000",()=>{
    console.log("listening on port 3000");
}); 