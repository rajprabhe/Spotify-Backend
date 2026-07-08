const mongoose = require('mongoose')

const musicSchema = new mongoose.Schema({
    uri : {
        type : String,
        required : true
    },
    title : {
        type : String,
        required : true
    },
    artist : {
        type : mongoose.Schema.Types.ObjectId,
        ref : "user" ,// connecting music to user model by primary key concept same as mysql database
        required : true
    }
})

const musicModel = mongoose.model("music", musicSchema)

module.exports = musicModel;