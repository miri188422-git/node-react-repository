const mongoose=require("mongoose")

const connectDB=async()=>{
        try{
            await mongoose.connect(process.env.DataBaseURL)
        }
        catch(err){
            console.error(err)
        }
}
module.exports=connectDB
