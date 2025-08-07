const mongoose  = require("mongoose");
const Chat = require("./models/chat");
main().then((res)=>{
    console.log("connection succesful");
})
.catch(err => console.log(err));

async function main() {
  await mongoose.connect('mongodb://127.0.0.1:27017/whatapp');
}
let allchats = [
    {
    from:"hania",
    to:"amir",
    msg:"hii bestie..",
    Created_at:new Date()
    },
    {
    from:"shruti",
    to:"ruvi",
    msg:"hii authy..",
    Created_at:new Date()
    },
    {
    from:"jiya",
    to:"Aaishis",
    msg:"hii aaishi..",
    Created_at:new Date()
    },
    {
    from:"anu",
    to:"Aaishis",
    msg:"hlo sneha..",
    Created_at:new Date()
    },
    {
    from:"shivani",
    to:"sukriti",
    msg:"hlo  suku..",
    Created_at:new Date()
    },
    {
    from:"arjan",
    to:"sneha",
    msg:"hii billu..",
    Created_at:new Date()
    }

];
Chat.insertMany(allchats);
