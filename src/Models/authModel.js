const { default: mongoose } = require("mongoose");

const UserSchema = new mongoose.Schema({
    userName:{
        type:String
    },
    image:{
        // type:String
        type:Array
    },
    email:{
        type:String,
        unique: true,
        // required: true
    },
    mobilenumber:{
        type:Number,
        unique:true,
        // required:true
    },
    password:{
        type:String,
        // required:true,
        min:6,
        max:16
    },
    otp:{
        type:String,
        min:6
    },
    otpExpiry:{
        type:Date
    }


},{
    collection:"Register"
}
)

const UserModel = mongoose.model("Register",UserSchema)


module.exports=UserModel