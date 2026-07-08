const userModel = require('../models/user.model')
const jwt = require('jsonwebtoken')
const bcrypt = require('bcryptjs')

async function registerUser(req, res) {

    const { username, email, password , role = "user"}  = req.body;

    const isuserAlreadyExist = await userModel.findOne({
        $or : [ // if either username or email already exist then it will return true
            {username},
            {email}
        ]
    })

    if(isuserAlreadyExist){
        return res.status(409).json({
            message : "User already exist"
        })
    }

    const hash = await bcrypt.hash(password, 10)

    const user = await userModel.create({
        username,
        email,
        password : hash,
        role
    })

    const token = jwt.sign({ 
        id : user._id, // one property must unique for every user and _id is unique for every user
        role : user.role
    }, process.env.JWT_SECRET)

    res.cookie('token', token)

    res.status(201).json({
        message : "User registered successfully",
        user : {
            id : user._id,
            username : user.username,
            email : user.email,
            role : user.role
        }
    })


}


async function loginuser(req, res) {
    const {username, email, password} = req.body;

    const user = await userModel.findOne({
        $or : [
            {username},
            {email}
        ]
    })

    if(!user){ // if user is not found then it will return false
        return res.status(401).json({
            message : "Invalid credentials"
        })
    }

    const isPasswordValid = await bcrypt.compare(password, user.password) // it will compare the password entered by user with the hashed password stored in database and return true or false

    if(!isPasswordValid){  // if password is not valid then it will return false
        return res.status(401).json({
            message : "Invalid credentials"
        })
    }

    const token = jwt.sign({
        id : user._id,
        role : user.role
    }, process.env.JWT_SECRET)

    res.cookie('token', token)

    res.status(200).json({
        message : "User logged in successfully",
        user : {
            id : user._id,
            username : user.username,
            email : user.email,
            role : user.role
        }
    })

}

async function logoutUser(req, res){
    res.clearCookie('token')

    res.status(200).json({
        message : "User logged out successfully"
    })

}

module.exports = { registerUser ,loginuser, logoutUser} 