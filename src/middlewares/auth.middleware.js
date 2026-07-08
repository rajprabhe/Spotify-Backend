const jwt = require('jsonwebtoken')

async function authArtist(req, res , next){

     const token = req.cookies.token
    
    if(!token){
        return res.status(401).json({
            message : "Unauthorized"
        })
    }

    try {
        const decoded = jwt.verify(token, process.env.JWT_SECRET)

        if(decoded.role !== "artist"){
            return res.status(403).json({
                message : "You dont have acces to create music"
            })
        }

        // req.user is a custom property that we can use to store the decoded token data, you can name it whatever you want
        // this is useful because you can access the decoded token data in the controller without having to decode the token again

        req.user = decoded // you can access the decoded token in the controller using req.user
        next() // use this to move to the next middleware or controller
     
    }catch (error) {
        console.log(error)

        return res.status(401).json({
            message : "Unauthorized"
        })
    }


}

async function authUser(req, res, next){

    const token = req.cookies.token

     if(!token){
        return res.status(401).json({
            message : "Unauthorized"
        })
    }

    try{
        const decoded = jwt.verify(token, process.env.JWT_SECRET)

        if(decoded.role !== "user" ){ // only users can access this route, artists cannot access this route
            return res.status(403).json({
                message : "You dont have acces to this resource"
            })
        }
        
        
        
        req.user = decoded // you can access the decoded token in the controller using req.user
        
        next() // use this to move to the next middleware or controller

    }catch(error){
        console.log(error)
        return res.status(401).json({
            message : "Unauthorized"
        })
    }

}

module.exports = { authArtist , authUser}