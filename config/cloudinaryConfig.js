// config/cloudinaryConfig.js
const cloudinary = require('cloudinary').v2;

cloudinary.config({
  cloud_name: 'dywemgp0i',
  api_key: '458126744165737',
  api_secret: 'VPLlYH1W6GhYiZigjrtO8AS4HBI',
});



async function claudUplode (path) {
    
    return  img = await cloudinary.uploader.upload(path)
}

module.exports = claudUplode;
