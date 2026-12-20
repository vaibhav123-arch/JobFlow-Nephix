import type{Request,Response,NextFunction} from "express";
import Job from "../models/job.model.js";
import mongoose from "mongoose";

const escapeRegex = (value: string) => {
    return value.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
};


const getJobs = async (
    req: Request,
    res: Response,
    next: NextFunction
) => {
    try {
        const {
            search,
            location,
            isRemote,
            minSalary,
            maxSalary,
            sort,
            page = "1",
            limit = "10"
        } = req.query;

        if (
    (search && (typeof search !== "string" || search.length > 100)) ||
    (location && (typeof location !== "string" || location.length > 100))
) {
    return res.status(400).json({
        message: "Search and location must be strings under 100 characters"
    });
}

        // Build MongoDB filter
        const filter: any = {};

        if (search) {
    const safeSearch = escapeRegex(search);

    filter.$or = [
        { title: { $regex: safeSearch, $options: "i" } },
        { company: { $regex: safeSearch, $options: "i" } },
        { description: { $regex: safeSearch, $options: "i" } }
    ];
}
if (location) {
    const safeLocation = escapeRegex(location as string);

    filter.location = {
        $regex: safeLocation,
        $options: "i"
    };
}

        if (isRemote !== undefined) {
            if (isRemote !== "true" && isRemote !== "false") {
                return res.status(400).json({
                    message: "isRemote must be true or false"
                });
            }

            filter.isRemote = isRemote === "true";
        }

        if (minSalary !== undefined || maxSalary !== undefined) {
            filter.salary = {};

            if (minSalary !== undefined) {
                const min = Number(minSalary);

                if (!Number.isFinite(min) || min < 0) {
                    return res.status(400).json({
                        message: "Invalid minimum salary"
                    });
                }

                filter.salary.$gte = min;
            }

            if (maxSalary !== undefined) {
                const max = Number(maxSalary);

                if (!Number.isFinite(max) || max < 0) {
                    return res.status(400).json({
                        message: "Invalid maximum salary"
                    });
                }

                filter.salary.$lte = max;
            }
        }

        if (
    minSalary !== undefined &&
    maxSalary !== undefined &&
    Number(minSalary) > Number(maxSalary)
    ) {
    return res.status(400).json({
        message: "Minimum salary can not exceed maximum salary"
    });
   }

        // Pagination
        const currentPage = Number(page);
        const pageSize = Number(limit);

        if (
            !Number.isInteger(currentPage) ||
            currentPage < 1 ||
            !Number.isInteger(pageSize) ||
            pageSize < 1 ||
            pageSize > 100
        ) {
            return res.status(400).json({
                message: "Invalid page or limit"
            });
        }

        // Sorting
        if (
    sort !== undefined &&
    sort !== "salary" &&
    sort !== "-salary" &&
    sort !== "newest"
) {
    return res.status(400).json({
        message: "Invalid sort option"
    });
}

const sortOptions: any = {};

if (sort === "salary") {
    sortOptions.salary = 1;
} else if (sort === "-salary") {
    sortOptions.salary = -1;
} else {
    sortOptions.createdAt = -1;
}

const skip = (currentPage - 1) * pageSize;

const [jobs, totalJobs] = await Promise.all([
    Job.find(filter)
        .sort(sortOptions)
        .skip(skip)
        .limit(pageSize),

    Job.countDocuments(filter)
]);

return res.status(200).json({
    message: "Jobs fetched successfully",
    pagination: {
        totalJobs,
        currentPage,
        totalPages: Math.ceil(totalJobs / pageSize),
        pageSize
    },
    jobs
});

    } catch (error) {
        return next(error);
    }

};


const getJobById = async (
    req: Request,
    res: Response,
    next: NextFunction
) => {
    try {
        const { id } = req.params;

        if (!mongoose.isValidObjectId(id)) {
            return res.status(400).json({
                message: "Invalid job ID"
            });
        }

        const job = await Job.findById(id);

        if (!job) {
            return res.status(404).json({
                message: "Job not found"
            });
        }

        return res.status(200).json({
            message: "Job fetched successfully",
            job
        });

    } catch (error) {
        return next(error);
    }
};


const getEmployerJobs = async (
    req: Request,
    res: Response,
    next: NextFunction
) => {
    try {
        const jobs = await Job.find({
            employer: req.user!.id
        }).sort({ createdAt: -1 });

        return res.status(200).json({
            message: "Employer jobs fetched successfully",
            jobs
        });
    } catch (error) {
        return next(error);
    }
};



const createJob = async(req:Request , res:Response ,next:NextFunction)=>{
    try{

      if (
      !req.body ||
      typeof req.body !== "object" ||
      Array.isArray(req.body)
      ) {
      return res.status(400).json({
      message: "Request body must be a valid object"
       });
       }

        const allowedFields = [
            "title",
            "company",
            "description",
            "location",
            "salary",
            "isRemote"
        ];

        const receivedFields = Object.keys(req.body);

        const invalidFields = receivedFields.some((field) => {
            return !allowedFields.includes(field);
        });

        if (invalidFields) {
            return res.status(400).json({
                message: "Invalid fields provided"
            });
        }
        
        const{title,company,description,location} = req.body;
    if (
    typeof title !== "string" || !title.trim() ||
    typeof company !== "string" || !company.trim() ||
    typeof description !== "string" || !description.trim() ||
    typeof location !== "string" || !location.trim()
    ) {
    return res.status(400).json({
        message: "Please provide valid required fields"
    });
    }

        if(req.body.salary !== undefined && (typeof req.body.salary !== "number" ||
        !Number.isFinite(req.body.salary) ||
        req.body.salary < 0) ){
            return res.status(400).json({
                message:"Salary should be a valid non negative number"
            })
        }

        if (
        req.body.isRemote !== undefined &&
        typeof req.body.isRemote !== "boolean"
        ) {
        return res.status(400).json({
        message: "isRemote must be a boolean"
        });
        }

        const newJob = await Job.create({
        title,
        company,
        description,
        location,
        salary: req.body.salary,
        isRemote: req.body.isRemote,
        employer: req.user!.id
        });

        return res.status(201).json({
            "message": "Job created successfully",
            "job": newJob
        });
    }
    catch(error) {
    return next(error);
    };

};

const updateJob = async(req:Request , res:Response ,next:NextFunction)=>{
   

    try{
        if (
        !req.body ||
        typeof req.body !== "object" ||
        Array.isArray(req.body)
        ) {
        return res.status(400).json({
        message: "Request body must be a valid object"
        });
        } 

        if (!mongoose.isValidObjectId(req.params.id)) {
        return res.status(400).json({
        message: "Invalid job ID"
        });
        }

        if(Object.keys(req.body).length === 0){
            return res.status(400).json({
                message : "plz return atleast one field to update"
            })
        }

    const allowedFields = [
    "title",
    "company",
    "description",
    "location",
    "salary",
    "isRemote"
    ];

    const receivedFields = Object.keys(req.body);
    const invalidFields = receivedFields.some((field) => {
    return !allowedFields.includes(field);
    });

    if (invalidFields) {
    return res.status(400).json({
        message: "Invalid fields provided"
    });
    }

       if(req.body.salary !== undefined && (typeof req.body.salary !== "number" ||
        !Number.isFinite(req.body.salary) ||
        req.body.salary < 0) ){
            return res.status(400).json({
                message:"Salary should be a valid non negative number"
            })
        }

        if (
        req.body.isRemote !== undefined &&
        typeof req.body.isRemote !== "boolean"
        ) {
        return res.status(400).json({
        message: "isRemote must be a boolean"
        });
        }

        const { title, company, description, location } = req.body;

        if (
        (title !== undefined && (typeof title !== "string" || !title.trim())) ||
        (company !== undefined && (typeof company !== "string" || !company.trim())) ||
        (description !== undefined && (typeof description !== "string" || !description.trim())) ||
        (location !== undefined && (typeof location !== "string" || !location.trim()))
        ) {
        return res.status(400).json({
          message: "String fields must contain valid text"
        });
        }
        
        const updateData = Object.fromEntries(
            Object.entries(req.body).filter(([key])=>
             allowedFields.includes(key)
            )
        );

       const job = await Job.findById(req.params.id);

       if (!job) {
       return res.status(404).json({
       message: "Job not found"
       });
      }
      
     if (!job.employer || job.employer.toString() !== req.user!.id) {
    return res.status(403).json({
        message: "You are not authorized to modify this job"
      });
     }
      
     const updated = await Job.findByIdAndUpdate(
    req.params.id,
    updateData,
    {
        new: true,
        runValidators: true
    }
    );
        
        return res.status(200).json({
            "message": "Job updated successfully",
            job:updated   
        });
    }
    catch(error) {
    return next(error);
    };
};

const deleteJob = async(req:Request , res:Response ,next:NextFunction)=>{
    try{
        if(!mongoose.isValidObjectId(req.params.id)){
            return res.status(400).json({
              message : "invalid id" 
            })
        }
        const job = await Job.findById(req.params.id);

     if (!job) {
    return res.status(404).json({
        message: "Job not found"
    }); 
    }

    if (!job.employer || job.employer.toString() !== req.user!.id) {
    return res.status(403).json({
        message: "You are not authorized to delete this job"
    });
    }

    await job.deleteOne();

   return res.status(200).json({
    message: "Job deleted successfully",
    job
    });

    }
   catch(error) {
    return next(error);
    };
};

export {
    getJobs,
    getJobById,
    getEmployerJobs,
    createJob,
    updateJob,
    deleteJob
};