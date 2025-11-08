const UserSchema=require("../Modules/users")
const bcrypt=require("bcrypt")
const JWT=require("jsonwebtoken")
const login=async (req,res)=>{
    const{userName,password}=req.body
    
    if(!userName||!password)
       return res.status(401).send("userName,password are required")
    const found=await UserSchema.findOne({userName})
    if(!found||found.active==false)
        return res.status(401).send("unathourized")
    const match=await bcrypt.compare(password,found.password)
    if(!match)
        return res.status(401).send("unathourized")

    const userToken={
        id:found._id,
        userName:found.userName,
        fullName:found.fullName,
        roles:found.roles,
        activa:found.active,
        phone:found.phone,
        email:found.email
}
    const token= await JWT.sign(userToken,process.env.ACCESS_TOKEN,
)
    res.json({token})
}
module.exports={login}



