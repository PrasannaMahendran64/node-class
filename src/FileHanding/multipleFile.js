const UserModel = require("../Models/authModel");
const userJoiSchema = require("../Validation/joiSchema");

const multipleFilesDetails = async(req,res)=>{
    try {
        const userdata = req.body;
        const {error,value}=userJoiSchema.validate(userdata)

        if(error){
             return res.status(400).send(error)
        }

        const StoreData = new UserModel(value)
        await StoreData.save()
         return res.status(200).send({message:"Data uploaded successfully"});
    } catch (error) {
        return res.status(error.statusCode || 500).send({message: error.message ||"Error when regsitering user"})
    }
}

module.exports={
    multipleFilesDetails
}