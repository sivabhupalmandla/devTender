const express=require("express")
const app=express();

app.use("/",(req,res)=>{
 res.send("looser boye")
})
app.use("/badboy",(req,res)=>{
 res.send("looser boye1 ")
})
app.use("/bad",(req,res)=>{
 res.send("looser boye2 looser")
})
app.listen(40000,()=>{
    console.log("server is runnig....!")
})