const UserModel = require("../Models/usermodel")



const userCreateController = async (req,res)=>{
    try {

        const userData = req.body;
        const StoreData = new UserModel(userData)
        await StoreData.save();

        res.status(201).send("User Data Created Successfully")
        
    } catch (error) {

        res.status(500).send("Error")

        
    }
}

const showUserController = async (req,res)=>{
    try {
        const showUser =await UserModel.find();
        res.status(201).send({data:showUser})
    } catch (error) {
        res.status(500).send("error")
    }
}


const updateUserController = async (req,res)=>{
    try {
        const {name,email}= req.body;

        const updateuser = await UserModel.findOneAndUpdate({email:email},{name:name},{new:true})
        res.status(201).send({data:updateuser})
    } catch (error) {
         res.status(500).send("error")
        
    }
}

const deleteUserController = async (req,res)=>{
    try {
        const id = req.params.id;
        const deleteuser = await UserModel.findByIdAndDelete(id)
        res.status(201).send({message:"Data Deleted",data:deleteuser})
    } catch (error) {
        res.status(500).send("error")
        
    }
}


module.exports ={
    userCreateController,
    showUserController,
    updateUserController,
    deleteUserController
}