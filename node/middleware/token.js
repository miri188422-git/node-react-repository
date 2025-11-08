const JWT = require("jsonwebtoken")
const jwt = async (req, res, next) => {
    const athourHead = req.headers.authorization || req.headers.Authorization
    if (!athourHead?.startsWith("Bearer "))
        return res.status(401).send("unathorization")
    const token = athourHead.split(" ")[1]
    JWT.verify(
        token,
        process.env.ACCESS_TOKEN,
        (err, decode) => {
            if (err)
                return res.status(401).send("Forbidden")
            req.user = decode
            next()

        }
    )
}
module.exports={jwt}