import express from "express";

const app = express();

app.get('/', (req, res)=>{
    res.send("Hello world");
})

app.listen(3000, ()=>{
    console.log("Server is runnning on 3000");
})

console.log("env variable");
console.log(process.env.DATABASE_URL);