const MovieModel = require("../Models/movieModel")

const createMovieModel = async (req,res) =>{

    try {
        const CreateMovie = req.body;
        const StoreMovie = new MovieModel(CreateMovie)
        await StoreMovie.save();
        res.status(201).send("Movie Details Created Successfully")

    } catch (error) {
        res.status(500).send({message:error})
    }
}


const showMovieDetails = async (req,res)=>{
    try {

        const id = req.params.id

        const showMovie = await MovieModel.findById(id)
        res.status(201).send({data:showMovie})
        
    } catch (error) {
        res.status(500).send({message:error})
        
    }
}


const updateMovieDetails = async(req,res)=>{
    try {
        const {title,rating}=req.body
        const updateMovie = await MovieModel.findOneAndUpdate({title:title  },{rating:rating},{new:true})
        res.status(201).send({data:updateMovie})
    } catch (error) {
        res.status(500).send({message:error})
    }
}


const deleteMovieDetails = async (req,res)=>{
    try {

        const id = req.params.id

        const deleteMovie = await MovieModel.findByIdAndDelete(id)

        res.status(201).send({data:deleteMovie})
        
    } catch (error) {
         res.status(500).send({message:error})
        
    }
}





module.exports={
    createMovieModel,
    showMovieDetails,
    updateMovieDetails,
    deleteMovieDetails
}