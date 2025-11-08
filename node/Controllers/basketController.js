const basketSchema = require("../Modules/basket")
const PictureSchema = require("../Modules/pictures")
const getBasket = async (req, res) => {
    const baskets = await basketSchema.find({user:req.user.id}).lean()
    let b= []
    for (let index = 0; index < baskets.length; index++) {
        let element = baskets[index];
        let p =await PictureSchema.findById(element.picture)
        const n={"urlPic":p.urlPic,"pictureName":p.pictureName,"Painter":p.Painter,"description":p.description,
            "price":p.price,"amountBasket":element.amountBasket,"_id":element._id}
       
        b.push(n)
    }
    res.json(b)
}
const addBasket = async (req, res) => {
    const { picture } = req.body
    // console.log(picture);
    const foundPicture = await PictureSchema.findOne({ _id: picture })

    if (!foundPicture) {
        console.log(foundPicture + "111");
        return res.status(401).send("not found!")
    }
    if (foundPicture.amount > 0) {
        const found = await basketSchema.findOne({ user: req.user.id, picture })
        if (found) {
            console.log("ss");
            found.amountBasket += 1
             console.log(found);
             await found.save()
        }
        else {
            const add = await basketSchema.create({ user: req.user.id, picture, amountBasket: 1 })
            res.json(add)
            if (!add)
                return res.status(409).send("add failed")
        }
        foundPicture.amount =  foundPicture.amount-1

         await foundPicture.save()
        return res.send("Picture added to Basket")

    }
}
const deleteBasket = async (req, res) => {
    
    const baskets = await basketSchema.find({ user: req.user.id })
    for (let index = 0; index < baskets.length; index++) {
        const foundPicture = await PictureSchema.findOne({ _id:baskets[index].picture })
        foundPicture.amount += baskets[index].amountBasket
        await foundPicture.save()
        await baskets[index].deleteOne()
    }
    return res.send("...")

}
const deleteOneBasket = async (req, res) => {
    const { id } = req.params
    
    const found = await basketSchema.findOne({_id:id})
     console.log("found",found);
    const foundPicture = await PictureSchema.findOne({_id:found.picture})
    
    console.log("foundPicture",foundPicture);
    foundPicture.amount += found.amountBasket   
    await foundPicture.save()
    await found.deleteOne()
    return res.send("...")
}
module.exports = { getBasket, addBasket, deleteBasket, deleteOneBasket }

