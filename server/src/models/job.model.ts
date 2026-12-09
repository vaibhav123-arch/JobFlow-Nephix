import mongoose from "mongoose";

interface IJob {
    title:string;
    company:string;
    description:string;
    location:string;
    salary?:number;
    isRemote?:boolean;
    employer: mongoose.Types.ObjectId;
}

const jobSchema = new mongoose.Schema<IJob>({
    employer: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "User",
    required: true
    },
    title:{
        type: String,
        required:true
    },
    company:{
        type: String,
        required:true
    },
    description:{
        type: String,
        required:true
    },
    location:{
        type: String,
        required:true

    },
    salary:{
        type: Number
    },
    isRemote:{
        type: Boolean
    }
});

const Job= mongoose.model<IJob>("Job",jobSchema);

export default Job;