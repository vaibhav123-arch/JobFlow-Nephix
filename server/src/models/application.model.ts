import mongoose from "mongoose";

type ApplicationStatus = "pending" | "accepted" | "rejected";

interface IApplication {
    job: mongoose.Types.ObjectId;
    applicant: mongoose.Types.ObjectId;
    status: ApplicationStatus;
}

const applicationSchema = new mongoose.Schema<IApplication>(
    {
        job: {
            type: mongoose.Schema.Types.ObjectId,
            ref: "Job",
            required: true
        },

        applicant: {
            type: mongoose.Schema.Types.ObjectId,
            ref: "User",
            required: true
        },

        status: {
            type: String,
            enum: ["pending", "accepted", "rejected"],
            default: "pending"
        }
    },
    { timestamps: true }
);

applicationSchema.index(
    { job: 1, applicant: 1 },
    { unique: true }
);

const Application = mongoose.model<IApplication>(
    "Application",
    applicationSchema
);

export default Application;