require("dotenv").config()
const connectDB=require("./connectionDB")
const mongoose=require("mongoose")
const cors=require("cors")
const corsOptions=require("./config/corsOptions")
const express=require("express")
const app=express()
const PORT=process.env.PORT||2500
connectDB()
app.use(express.json())
app.use(cors(corsOptions))
app.use("/api/user",require("./Routes/userRoute"))
app.use("/api/picture",require("./Routes/pictureRoute"))
app.use("/api/register",require("./Routes/registerRoute"))
app.use("/api/login",require("./Routes/loginRoute"))
app.use("/api/basket",require("./Routes/basketRoute"))
mongoose.connection.once("open",()=>{
console.log("connect");
app.listen(PORT,()=>{
    console.log(PORT);
})
})
mongoose.connection.on("error",err=>{
console.log(err);
});

