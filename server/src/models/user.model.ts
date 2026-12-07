import mongoose from "mongoose";

type UserRole = "jobseeker" | "employer";

interface IUser {
    name:string,
    email:string,
    password:string,
    role:UserRole,
}

const userSchema = new mongoose.Schema<IUser>(
    {
        name:{
            type:String,
            required:true,
            trim:true
        },

        email:{
            type:String,
            required:true,
            unique:true,
            trim:true,
            lowercase:true
        },
        
        password:{
            type:String,
            required:true
        },
         
        role:{
            type:String,
            enum:["jobseeker","employer"],
            default: "jobseeker"
        }

    },
    {
        timestamps:true
    }

);

const User = mongoose.model<IUser>("User",userSchema);


export default User;