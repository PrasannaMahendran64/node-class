const UserModel = require("../Models/authModel");

const userFileDetails = async (req,res)=>{
    try {
        const userData = req.body
        userData.image = req.file.filename;
        const StoreData = new UserModel(userData)
        await StoreData.save()

        return res.status(201).send({message:"Data uploaded successfully"})

    } catch (error) {
        return res.status(error.statusCode || 500).send({message: error.message ||"Error when regsitering user"})

        
    }
}

module.exports={
    userFileDetails
}