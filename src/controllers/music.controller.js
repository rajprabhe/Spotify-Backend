const musicModel = require('../models/music.model')
const albumModel = require('../models/album.model')
const {uploadFile} = require('../services/storage.service')
const jwt = require('jsonwebtoken')

async function createMusic(req, res) {

    
    
    const { title } = req.body;
    const file = req.file;

    const result = await uploadFile(file.buffer.toString('base64')) // convert file buffer to base64 string

    const music = await musicModel.create({
        uri : result.url,
        title,
        artist : req.user.id // we can access the decoded token data in the controller using req.user because we set it in the authArtist middleware
    })

    res.status(201).json({
        message : "Music created successfully",
        music : {
            id : music._id,
            uri : music.uri,
            title : music.title,
            artist : music.artist
        }
    }) 
   

}



async function createAlbum(req, res){
   

        const { title , musics} = req.body;

        const album =  await albumModel.create({
            title,
            musics : musics,
            artist : req.user.id // we can access the decoded token data in the controller using req.user because we set it in the authArtist middleware
        })

        res.status(201).json({
            message : "Album created successfully",
            album : {
              id : album._id,
              title : album.title,
              artist : album.artist,
              music : album.musics
            }
        })
 
}

async function getAllMusics(req, res){

    const musics = await musicModel
    .find()
    .skip(1) // skip the first music, you can change this number to skip more or less musics
    .limit(2) // limit the number of musics returned to 2, you can change this number to return more or less musics
    .populate("artist", "username email") // populate the artist field with the username and email of the artist
  
    res.status(200).json({
        message : "Musics retrieved successfully",
        musics : musics
    })
}

async function getAllAlbums(req, res){

    const albums = await albumModel.find().select("title artist").populate("artist", "username email") // select only the title and artist fields of the album and populate the artist field with the username and email of the artist

    res.status(200).json({
        message : "Albums retrieved successfully",
        albums : albums
    })
}

async function getAlbumbyId(req, res){

    const albumId = req.params.albumId;

    const album = await albumModel.findById(albumId).populate("artist", "username email").populate("musics")

    return res.status(200).json({
        message : "Aibum fetch succefully",
        album : album // 
    })




}

module.exports = { createMusic , createAlbum , getAllMusics , getAllAlbums , getAlbumbyId}
