const multer = require('multer')
const path = require('path')
const fs = require('fs')


const storage = multer.diskStorage({
    destination: function(req,file ,cb){
        console.log("file",file)
        cb(null,"src/Uploads")
    },
    filename:function(req,file,cb){
        const extension = path.extname(file.originalname)
        const fileName = `${Date.now()}-${file.originalname}`
        cb(null,fileName)
    }
})

const Upload = multer({storage:storage})

module.exports = Upload