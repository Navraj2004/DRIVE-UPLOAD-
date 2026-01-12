const multer = require('multer');
const firebaseStorage = require('multer-storage-firebase');
const firebase = require('./firebase.config');
const serviceAccount = require('../ ');

const storage = firebaseStorage({
      credentials:firebase.credential.cert(serviceAccount),
      bucketName:' ',
      unique:true,
})

const upload = multer({
    storage:storage,
})

module.exports= upload;