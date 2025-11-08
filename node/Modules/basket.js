const mongoose=require("mongoose")

const basketSchema=new mongoose.Schema({
    user:{
        type:mongoose.Types.ObjectId,
        ref:"User"
    },
    picture:{
        type:mongoose.Types.ObjectId,
        ref:"Picture"
    },
    amountBasket:{
        type:Number,
        default:1
    }
},{timestamps:true})
module.exports=mongoose.model("Basket",basketSchema)
