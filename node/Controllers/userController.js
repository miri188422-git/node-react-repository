const UserSchema = require("../Modules/users")
const getAll = async (req, res) => {
    const users = await UserSchema.find().lean().limit(10)
    res.json(users)
}
const getById = async (req, res) => {
    const { id } = req.params
    if (!id) {
        return res.status(404).send("not found!")
    }
    const user = await UserSchema.findOne(id).lean()
    res.json(user)
}
const createUser = async (req, res) => {
    const { userName, password, fullName, phone, email, roles, active } = req.body
    if (!userName || !password || !fullName || !phone)
        return res.status(404).send("userName,password,fullName,phone are required!!")
    const newUser = await UserSchema.create({ userName, password, fullName, phone, email, roles, active })
    if (newUser)
        return res.status(201).send("newUser created")
    else
        return res.status(400).send("invalid newUser")
}
const updateUserById = async (req, res) => {
    const { _id,userName, password, fullName, phone, email, roles, active } = req.body
    if(!_id)
    return res.status(404).send("id is required")
    const found=await UserSchema.findById(id)
    if(!found)
    return res.status(404).send("not found!")
    found.userName=userName
    found.password=password
    found.fullName=fullName
    found.phone=phone
    found.email=email
    found.roles=roles
    found.active=active
    const updateUser= await found.save()
}
const deleteById=async(req,res)=>{
    const{id}=req.body
    if(!id)
    return res.status(404).send("id is required")
    const found =await UserSchema.findById(id)
    if(!found)
    return res.status(404).send("not found")
    await found.deleteOne()
}
module.exports={getAll,getById,createUser,updateUserById,deleteById}