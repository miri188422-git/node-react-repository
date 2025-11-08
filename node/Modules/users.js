const mongoose = require("mongoose")
const UserSchema = new mongoose.Schema({
  userName:
  {
    type: String,
    required: true,
    // maxLength: 9,
    unique:true,
    trim:true
  },
  password:
  {
    type: String,
    required: true
  },
  fullName:
  { 
      type: String,
      required:true
  },
  phone:
  {
    type: String,
    // length: 10,
    required: true
  },
  email:
  {
    type: String
  },
  roles:
  {
    type:String,
    enum:["User","Admin"],
    default:"User"
  },
  active:
  {
    type:Boolean,
    default:true
  },

}, {timestamps:true})
module.exports=mongoose.model("User1",UserSchema)