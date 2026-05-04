const mongoose = require('mongoose');
const mongoURI = "mongodb://localhost:27017/inotebook";

const connectToMongo = async()=>{
    try {
        await mongoose.connect(mongoURI);
        console.log("mongoDB connected");
    } catch (error) {
        console.error("mongodb connection fail",error);
        
    }

};

module.exports = connectToMongo;