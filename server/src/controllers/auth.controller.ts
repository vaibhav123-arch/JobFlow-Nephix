import type {Request,Response,NextFunction} from "express";
import User from "../models/user.model.js";
import bcrypt from "bcrypt";

const registerUser = async(
    req:Request , res:Response ,next:NextFunction
)=>{
 try{
  const{name,email,password}=req.body;

  if(!name || !email || !password){
    return res.status(400).json({
        message: "Name,email and password required"
    });
  }

 const normalizedEmail = email.trim().toLowerCase();

const existingUser = await User.findOne({
    email: normalizedEmail
});

  if(existingUser){
    return res.status(409).json({
        message:"The email already exists"
    });
  }

  const hashedPassword = await bcrypt.hash(password,10);

  const newUser = await User.create({
    name,
    email:normalizedEmail,
    password:hashedPassword
  });

  return res.status(201).json({
    message: "User successfuly registered",
    user: {
        id:newUser._id,
        name:newUser.name,
        email:newUser.email,
        role:newUser.role
    }
  })
 }
 catch(error
 ){
  return next(error);
 }
}

export {registerUser};