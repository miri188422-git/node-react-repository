const admin=(req,res,next)=>{
    if(req.user.roles=="Admin"){
        console.log(req.user.roles);
        next()
    }
    console.log(req.user.roles);
}
module.exports={admin}