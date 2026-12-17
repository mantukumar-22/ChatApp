import { User } from "../model/user.js";
import bcrypt from "bcryptjs";
import jwt from 'jsonwebtoken';


export const userRegister = async (req, res) => {
    try {
        const { name, email, password, gender } = req.body;

        if(!name || !email || !password || !gender){
            return res.status(400).json({
                success : false,
                message : "All field are requird"
            })
        }

        const exiting = await User.findOne({ email });

        if(exiting) {
            return res.status(400).json({
                message : "name already exit try different"
            })
        }

        const hashedPassword = await bcrypt.hash(password, 10);

        const user = await User.create({
            name,
            email,
            password : hashedPassword,
            gender
        })

        return res.status(201).json({
            success : true,
            message : "created ",
            user
        })

    }
    catch (err) {
        return res.status(500).json({
            success : false,
            message : err.message
        })
    }
}


export const userLogin = async (req, res) => {
    try {
        const { email, password } = req.body;
        
        if(!email || !password) {
            return res.status(400).json({
                success : false,
                message : "All fields are required"
            })
        }
        const user = await User.findOne({ email });
        if(!user) {
            return res.status(400).json({
                success : false,
                message : "Invalid Credentails"
            })
        }

        const isMatchPassword = await bcrypt.compare(password, user.password);

        if(!isMatchPassword) {
            return res.status(400).json({
                success : false,
                message : "Invalid Credentails"
            })
        }

        const token = jwt.sign({_id:user._id, email:email }, process.env.JWT_KEY, {expiresIn : 60*60});
        res.cookie('token', token, {maxAge : 60*60*1000})
        
        return res.status(200).json({
            success : true ,
            message : "Login"
        })
    }
    catch (err) {
        return res.status(500).json({
            success : false,
            message : err.message
        })
    }
}


export const getProfile = async (req, res) => {
    try {
        const loggedInUserId = req.id;
        const otherUsers = await User.find({ _id: { $ne: loggedInUserId } }).select("-password");
        return res.status(200).json(otherUsers);
    }
    catch (err) {
        return res.status(500).json({
            success : false,
            message : err.message
        })
    }
}


export const userLogout = async (req, res) => {
    try {
        return res.status(200).cookie("token", "", {maxAge:0}).json({
            success : true,
            message : "logout"
        })
    }
    catch (err) {
        return res.status(500).json({
            success : false,
            message : err.message
        })
    }
}