const mongoose = require('mongoose')

const userSchema = new mongoose.Schema({
    username :{
        type : String,
        required : true,
        unique : true
    },
    email : {
        type : String,
        required : true,
        unique : true
    },
    password : {
        type : String,
        required : true
    },
    role : {
        type : String,
        enum : ['user', 'artist'],
        default : 'user'
    }
})


//user --> username: tesr , password: 123 role: user
//artist --> username: test3 , password: test, role: artist
const userModel = mongoose.model('user', userSchema)

module.exports = userModel