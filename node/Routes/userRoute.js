const express=require("express")
const router=express.Router()
const {getAll,getById,createUser,updateUserById,deleteById}=require("../Controllers/userController")
router.get("/getAll",getAll)
router.get("/getById/:id",getById)
router.post("/createUser",createUser)
router.put("/updateUserById",updateUserById)
router.delete("/deleteById",deleteById)
module.exports=router