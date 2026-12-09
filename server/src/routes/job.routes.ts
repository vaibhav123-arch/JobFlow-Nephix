
import { Router } from "express";
import {
    getJobs,
    createJob,
    updateJob,
    deleteJob
} from "../controllers/job.controller.js";

import authMiddleware from "../middlewares/auth.middleware.js";
import authorizeRoles from "../middlewares/role.middleware.js";

const router = Router();

router.get("/", getJobs);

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
