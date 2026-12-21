const mongoose = require('mongoose');
const express = require("express");
const app = express();
const methodOverride = require('method-override');
const path = require("path")
const Chat = require("./models/chat.js");
const expressError = require("./expressError.js");


app.set("views",path.join(__dirname,"views"));
app.set("view engine","ejs");
app.use(express.static(path.join(__dirname,"public")));
app.use(express.urlencoded({extended:true}));
app.use(express.json());
app.use(methodOverride("_method"));

let port = 8080;


main()
.then( ()=>{
    console.log("connection successful");
})
.catch(err => console.log(err));

async function main() {
  await mongoose.connect('mongodb://127.0.0.1:27017/fakewhatsapp');
}


app.get("/",(req,res)=>{ 
    res.send("home");
});


app.get("/chats",wrapAsync( async(req,res)=>{
    try{
      let chats =await Chat.find();
      
      res.render("index.ejs",{chats});
    }catch(err){
        console.log(err);
    }
}));

app.get("/chats/new",wrapAsync( async(req,res)=>{
    try{
      let chats =await Chat.find();
      res.render("edit.ejs",{chats});
    }catch(err){
        console.log(err);
    }
}))

app.post("/chats",wrapAsync(async(req,res)=>{
    let { from, to, msg,} = req.body
    let newChat = new Chat({
        from: from,
        to: to,
        msg: msg,
        date_at: new Date()
    });
     await newChat.save();
    console.log(newChat);
    res.redirect("/chats");
    
}))

function wrapAsync(fn){
    return function(req, res, next){
        fn(req, res,next).catch((err)=>{next(err);})
    }
}


app.get("/chats/:id",wrapAsync( async(req,res,next)=>{
    let {id} = req.params;
    let chats = await Chat.findById(id);
    if(!chats){
        next( new expressError(404,"chat not found"));
    }
    res.render("editmsg.ejs", {chats});
 }));
    



app.get("/chats/:id/edit",wrapAsync( async(req,res,next)=>{       
    let {id} = req.params;
    let chats =await Chat.findById(id);
    res.render("editmsg.ejs",{chats})
}))

app.put("/chats/:id",wrapAsync( async(req,res)=>{
    let {id} = req.params;
    let { msg:newMsg} = req.body;
    let updatedChat =await Chat.findByIdAndUpdate( id, { msg : newMsg },{ runValidators : true , new : true });
    console.log(updatedChat);
    res.redirect("/chats");
}));

app.delete("/chats/:id",wrapAsync( async(req,res)=>{
       let {id} = req.params;
    let deletedChat = await Chat.findByIdAndDelete(id);
    console.log(deletedChat);
    res.redirect("/chats"); 
    
}));

const validationErrorHandler = (err)=>{
    console.log("this is a validation error!");
    console.dir(err.message);
    return err;
}


app.use((err, req, res, next)=>{
    console.log(err.name);
    if(err.name === "ValidationError"){
      err =  validationErrorHandler(err);
    }
    next(err);
});

app.use((err,req,res,next)=>{
    let {status = 403,message = "some error occured"} = err;
    res.status(status).send(message);
});


app.listen(port,()=>{
    console.log("the app is listening on port 8080");
});

