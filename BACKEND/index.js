const express=require("express");
const app=express();
const port=8080;

app.get("/register",(req,res)=>
{
    res.send("standard Get Response");
})

app.post("/register",(req,res)=>
{
    res.send("standard post Response");
})


app.listen(port,()=>
{
    console.log(`listening to port ${port}`);
})