const { generateToken } = require("../Middleware/auth")
const UserModel = require("../Models/authModel")
const bcrtypt = require('bcrypt')
const generateOTP = require("../utils/otpGeneration")
const mail = require("../utils/MailService")



const userRegisterController = async (req,res)=>{
    try {
        const User = req.body

        const exitUser = await UserModel.findOne({mobilenumber:User.mobilenumber})

        if(exitUser){
            res.status(400).send("you are already register")
        }

        const hashedpassword = await bcrtypt.hash(User.password,10)
        User.password = hashedpassword

        const StoreUser = await new UserModel(User).save();
        res.status(201).send({data:StoreUser})
    } catch (error) {
        res.status(500).send({message:error})
        
    }
}

const userLoginController = async (req,res)=>{
    try {
        const {mobilenumber,password} =req.body

        const exitUser = await UserModel.findOne({mobilenumber:mobilenumber})

        if(!exitUser){
            res.status(404).send("you are already register")
        }

        const comparePassword = await bcrtypt.compare(password,exitUser.password)

        if(!comparePassword){
            res.status(401).send("Incorrect Password");
        }

        const token = await generateToken(exitUser._id)

        res.status(201).send({message:"User Data created successfully",data:{token:token}})
    } catch (error) {
        res.status(500).send("Error when creating user")
    }
}


const userLoginwithotpController = async (req,res)=>{
    try {
        const {email}=req.body

        const exitUser = await UserModel.findOne({email:email})

        if(!exitUser){
            return res.status(404).send({message:"You are not registered"})
        }

        const otp = await generateOTP()

        exitUser.otp = otp;
        exitUser.otpExpiry = new Date(Date.now()+5*60*1000)

        await exitUser.save()

        const sendOTP = await mail(email,otp)

        return res.status(201).send({message:"User login successfully"})
    } catch (error) {
        return res.status(500).send("Error when creating user")
    }
}

const userVerifyOtpController = async (req,res)=>{
    try {

        const {email,otp} = req.body;


        const exitUser = await UserModel.findOne({email:email})

        if(!exitUser){
            return res.status(404).send({message:"You are not registered"})
        }
        if(exitUser.otp !== otp){
            return res.status(400).send({message:"Incorrect otp"})
        }

        if(Date.now() > exitUser.otpExpiry){
            return res.status(400).send({message:"otp expired"})
        }


        const token = await generateToken(exitUser._id)

        return res.status(201).send({message:"OTP verified successfully",data:{token:token}})
        
    } catch (error) {
         return res.status(500).send("Error when verify otp", error)
    }
}

const showProfileController = async (req,res) =>{
    try {
        const userId = req.user.id
        const showuser = await UserModel.findById(userId).select({password:0})
        return res.status(201).send({message:"User profile get successfully",data:showuser})
    } catch (error) {
         return res.status(500).send("Error when showing user")
        
    }
}

const forgetPasswordController = async (req,res)=>{
    try {
        const {email} = req.body 

        const users =await UserModel.findOne({email:email})

        if(!users){
            return res.status(404).send({message: "User not found"})
        }

        const otp = await generateOTP()

        users.otp = otp
        users.otpExpiry = new Date(Date.now()+5*60*1000) 
        await users.save()
        await mail(email,otp)

        return res.status(201).send({message: "Password reset OTP sent to your email"})
    } catch (error) {
        return res.status(500).send({ message: "Error while sending reset OTP" });
    }
}


const resetPasswordController = async (req,res)=>{
    try {
        const {email,otp,password}=req.body

        const users = await UserModel.findOne({email:email})

        if(!users){
            return res.status(404).send({ message: "User not found" });
        }

        if(users.otp !== otp){
            return res.status(400).send({ message: "Invalid OTP" });
        }

        if(new Date() > users.otpExpiry){
            return res.status(400).send({ message: "OTP expired" });
        }

        users.otp =otp
        users.otpExpiry = new Date(Date.now()+5*60*1000)

        await users.save()

        return res.status(200).send({ message: "Password reset successfully" });
    } catch (error) {
        return res.status(500).send({ message: "Error when resetting password" });
    }
}
module.exports={
    userRegisterController,
    userLoginController,
    userLoginwithotpController,
    userVerifyOtpController,
    showProfileController,
    forgetPasswordController,
    resetPasswordController
}