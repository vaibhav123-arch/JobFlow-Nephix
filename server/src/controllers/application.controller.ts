import type { Request, Response, NextFunction } from "express";
import mongoose from "mongoose";
import Job from "../models/job.model.js";
import Application from "../models/application.model.js";


const applyForJob = async (
    req: Request,
    res: Response,
    next: NextFunction
) => {
    try {
        const jobId = req.params.id;
        const applicantId = req.user!.id;

        // First: ensure jobId is a string
        if (typeof jobId !== "string") {
            return res.status(400).json({
                message: "Invalid job ID"
            });
        }

        // Second: validate MongoDB ObjectId
        if (!mongoose.isValidObjectId(jobId)) {
            return res.status(400).json({
                message: "Invalid job ID"
            });
        }

        const job = await Job.findById(jobId);

        if (!job) {
            return res.status(404).json({
                message: "Job not found"
            });
        }

        const existingApplication = await Application.findOne({
            job: jobId,
            applicant: applicantId
        });

        if (existingApplication) {
            return res.status(409).json({
                message: "You have already applied for this job"
            });
        }

        const application = await Application.create({
            job: jobId,
            applicant: applicantId
        });

        return res.status(201).json({
            message: "Application submitted successfully",
            application
        });

    } catch (error: any) {
        if (error.code === 11000) {
            return res.status(409).json({
                message: "You have already applied for this job"
            });
        }

        return next(error);
    }
};


    const getMyApplications = async (
    req: Request,
    res: Response,
    next: NextFunction
) => {
    try {
        const applications = await Application.find({
            applicant: req.user!.id
        }).populate("job");

        return res.status(200).json({
            message: "Applications fetched successfully",
            applications
        });

    } catch (error) {
        return next(error);
    }
};

const getEmployerApplications = async (
    req: Request,
    res: Response,
    next: NextFunction
) => {
    try {
        const jobs = await Job.find({
            employer: req.user!.id
        }).select("_id");

        const jobIds = jobs.map((job) => job._id);

        const applications = await Application.find({
            job: { $in: jobIds }
        })
            .populate("job")
            .populate("applicant", "name email");

        return res.status(200).json({
            message: "Applications fetched successfully",
            applications
        });

    } catch (error) {
        return next(error);
    }
};


const updateApplicationStatus = async (
    req: Request,
    res: Response,
    next: NextFunction
) => {
    try {
        const { id } = req.params;
        const { status } = req.body;

        // Validate application ID
        if (!mongoose.isValidObjectId(id)) {
            return res.status(400).json({
                message: "Invalid application ID"
            });
        }

        // Validate status
        if (!["accepted", "rejected"].includes(status)) {
            return res.status(400).json({
                message: "Status must be accepted or rejected"
            });
        }

        // Find application
        const application = await Application.findById(id);

        if (!application) {
            return res.status(404).json({
                message: "Application not found"
            });
        }

        // Find the job associated with this application
        const job = await Job.findById(application.job);

        if (!job) {
            return res.status(404).json({
                message: "Job not found"
            });
        }

        // Check job ownership
        if (
            !job.employer ||
            job.employer.toString() !== req.user!.id
        ) {
            return res.status(403).json({
                message: "You are not authorized to update this application"
            });
        }

        // Update status
        application.status = status;
        await application.save();

        return res.status(200).json({
            message: "Application status updated successfully",
            application
        });

    } catch (error) {
        return next(error);
    }
};


export { applyForJob ,getMyApplications,getEmployerApplications,updateApplicationStatus};