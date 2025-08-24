const mongoose = require('mongoose')

const MovieSchema = new mongoose.Schema({
    title: {
        type: String
    },
    genre: {
        type: [String]
    },
    rating: {
        type: Number,
        min: 0,
        max: 10
    },
    director: {
        type: String
    },
    musicdirector: {
        type: String
    },
    cast: {
        type: [String]
    },


})

const MovieModel = mongoose.model("Movie", MovieSchema)


module.exports = MovieModel