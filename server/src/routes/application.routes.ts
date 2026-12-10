import { Router } from "express";
import {
    applyForJob,
    getMyApplications,
    getEmployerApplications,
    updateApplicationStatus
} from "../controllers/application.controller.js";
import authMiddleware from "../middlewares/auth.middleware.js";
import authorizeRoles from "../middlewares/role.middleware.js";

const router = Router();

router.post(
    "/:id/apply",
    authMiddleware,
    authorizeRoles("jobseeker"),
    applyForJob
);
router.get(
    "/my",
    authMiddleware,
    authorizeRoles("jobseeker"),
    getMyApplications
);

router.get(
    "/employer",
    authMiddleware,
    authorizeRoles("employer"),
    getEmployerApplications
);

router.patch(
    "/:id/status",
    authMiddleware,
    authorizeRoles("employer"),
    updateApplicationStatus
);


export default router;