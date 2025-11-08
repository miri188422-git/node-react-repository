const PictureSchema = require("../Modules/pictures")
const getAll = async (req, res) => {
    const pictures = await PictureSchema.find().lean().limit(10)
    res.json(pictures)
}
const getById = async (req, res) => {
    const { id } = req.params
    console.log(id);
    
    if (!id) {
        return res.status(401).send("not found!")
    }
    const picture = await PictureSchema.find({_id:id}).lean()
    
    res.json(picture)
}
const createPicture = async (req, res) => {
    console.log(req.body)
    const {pictureName,Painter,description,price,amount} = req.body
    console.log(pictureName);
    if (!pictureName || !Painter || !description || !price)
        return res.status(401).send("name,Painter,description,price are required!!")
    const found=await PictureSchema.find({pictureName}).lean()
    if(found)
    return res.status(401).send("duplicate picture!")
    const newPicture = await PictureSchema.create({ pictureName,Painter,description,price,amount})
    if (newPicture)
        return res.status(200).send("newPicture created")
    else
        return res.status(409).send("invalid newPicture")
}
const updatePriceById = async (req, res) => {
    const { pictureName,price } = req.body
    if(!pictureName)
    return res.status(401).send("pictureName is required")
    const found=await PictureSchema.findOne({pictureName})
    if(!found)
    return res.status(401).send("not found!")
    found.price=price
    const updatePicture= await found.save()
    res.json({updatePicture})
}
const deleteById=async(req,res)=>{
    const{id}=req.body
    if(!id)
    return res.status(401).send("id is required")
    const found =await PictureSchema.findById(id)
    if(!found)
    return res.status(401).send("not found")
    await found.deleteOne()
}
module.exports= {getAll,getById,createPicture,updatePriceById,deleteById}