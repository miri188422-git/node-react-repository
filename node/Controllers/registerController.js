const UserSchema=require("../Modules/users")
const bcrypt=require("bcrypt")
const register=async(req,res)=>{
console.log(req.body);
   const{userName,password,fullName,phone,email}=req.body
   if(!userName||!password||!fullName||!phone||!email)
    return res.status(401).json("userName,password,fullName,phone,email are required")
   const duplicate=await UserSchema.findOne({userName:userName})
   if(duplicate)
    return res.status(
   ).send("duplicate user")
   const hashPassword= await bcrypt.hash(password,10)
   const user=await UserSchema.create({userName,password:hashPassword,fullName,phone,email})
   res.send(`${userName} created`)
}
module.exports={register}