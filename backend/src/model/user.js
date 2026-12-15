import mongoose from "mongoose";

const userModel = new mongoose.Schema({
    name : {
        type : String,
        required : true
    },
    email : {
        type : String,
        required : true,
        unique : true
    },
    password : {
        type : String,
        required : true
    },
    profilePhoto :{
        type : String
    },
    gender : {
        type : String,
        required : true,
        enum : ["male", "female"]
    }

} , {  timestamps: true })

export const User = mongoose.model("User", userModel);