import type {Request,Response,NextFunction} from "express";
import User from "../models/user.model.js";
import bcrypt from "bcrypt";
import jwt from "jsonwebtoken";


const registerUser = async(
    req:Request , res:Response ,next:NextFunction
)=>{
 try{
 const { name, email, password, role = "jobseeker" } = req.body;

  if(!name || !email || !password){
    return res.status(400).json({
        message: "Name,email and password required"
    });
  }
  if (!["jobseeker", "employer"].includes(role)) {
    return res.status(400).json({
        message: "Invalid user role"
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
    email: normalizedEmail,
    password: hashedPassword,
    role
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
};


 const loginUser = async (
    req: Request,
    res: Response,
    next: NextFunction
) => {
    try {
      const{email,password}=req.body;

      if (!email || !password) {
    return res.status(400).json({
        message: "Email and password are required"
    });
  }
    const user = await User.findOne({
      email: email.trim().toLowerCase()
     });

     if(!user){
      return res.status(401).json({
                message: "Invalid email or password"
            });
          } 
      const isPasswordCorrect = await bcrypt.compare(
       password,
       user.password             
      );      
     if (!isPasswordCorrect) {
    return res.status(401).json({
        message: "Invalid email or password"
    });
    }

    const jwtSecret = process.env.JWT_SECRET;

    if (!jwtSecret) {
    throw new Error("JWT_SECRET is not configured");
    }
    const token = jwt.sign({
      id: user._id,
      role:user.role    
    },
    jwtSecret,
    {
      expiresIn :"1d"
    }
    )

    return res.status(200).json({
    message: "Login successful",
    token,
    user: {
        id: user._id,
        name: user.name,
        email: user.email,
        role: user.role
    }
   });
    } 
    catch (error) {
        return next(error);
    }
    };

export {registerUser,loginUser};