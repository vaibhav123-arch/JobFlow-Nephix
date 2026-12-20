
import { Router } from "express";
import {
    getJobs,
    createJob,
    getJobById,
      getEmployerJobs,
    updateJob,
    deleteJob
} from "../controllers/job.controller.js";

import authMiddleware from "../middlewares/auth.middleware.js";
import authorizeRoles from "../middlewares/role.middleware.js";

const router = Router();

router.get("/", getJobs);
router.get("/:id", getJobById);
router.get(
    "/employer/my-jobs",
    authMiddleware,
    authorizeRoles("employer"),
    getEmployerJobs
);

router.post(
    "/",
    authMiddleware,
    authorizeRoles("employer"),
    createJob
);

router.put(
    "/:id",
    authMiddleware,
    authorizeRoles("employer"),
    updateJob
);

router.delete(
    "/:id",
    authMiddleware,
    authorizeRoles("employer"),
    deleteJob
);

export default router;
