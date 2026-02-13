import express from "express";
import mongoose from "mongoose"

const app = express();
app.use(express.json());

const PORT = 5000
const mongoURL = process.env.MONGO_URL;
// mongoURL =  mongodb://mongo:27017/mydatabase
mongoose.connect(mongoURL)
    .then(()=>console.log("MongoDB connected"))
    .catch(err=> console.log(err));

const User = mongoose.model("User",{
    name:String
});

app.get("/", (req,res)=>{
    res.send("Docker is running ...🏃");
});

app.post("/add",async(req,res)=>{
    const user = await User.create(req.body);
    res.json(user)
});

app.get("/users", async (req,res)=>{
    const users = await User.find();
    res.json(users)
})

app.listen(PORT,()=>{
    console.log(`Server is Running on port ${PORT}`)
});