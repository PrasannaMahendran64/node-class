const express = require('express')

const userController = require('../Controllers/usercontroller')

const MovieController = require("../Controllers/movieController")

const AuthController = require("../Authentication/user.Controller")

const FileHandlindController =require('../FileHanding/userfiles')
const multipleFilesController = require('../FileHanding/multipleFile')
const { verifyToken } = require('../Middleware/auth')
const Upload = require('../Middleware/fileStorage')

const router = express.Router()

//CRUD

router.post("/user",userController.userCreateController)

router.get("/showuser",userController.showUserController)

router.put("/updateuser",userController.updateUserController)

router.delete("/deleteuser/:id",userController.deleteUserController)


//Movie Management

router.post("/movie",MovieController.createMovieModel)

router.get("/showmovie/:id",MovieController.showMovieDetails)

router.put("/updatemovie",MovieController.updateMovieDetails)

router.delete("/deletemovie/:id",MovieController.deleteMovieDetails)


// Authentication

router.post("/register",AuthController.userRegisterController)

router.post("/login",AuthController.userLoginController)

router.post("/otplogin",AuthController.userLoginwithotpController)

router.post("/verifyotp",AuthController.userVerifyOtpController)

router.get("/profile",verifyToken,AuthController.showProfileController)

router.post("/forget",AuthController.forgetPasswordController)

router.post("/reset",AuthController.resetPasswordController)

// File Handling

router.post("/userdata",Upload.single("image"),FileHandlindController.userFileDetails)

router.post("/multiple",Upload.array("image",3),multipleFilesController.multipleFilesDetails)

module.exports =router