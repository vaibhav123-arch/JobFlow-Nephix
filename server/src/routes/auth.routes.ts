import {Router} from "express";
import {registerUser} from "../controllers/auth.controller";
import {loginUser} from "../controllers/auth.controller";
import authMiddleware from "../middlewares/auth.middleware.js";

const router = Router();

router.post('/register',registerUser);
router.post('/login',loginUser);
router.get("/me", authMiddleware, (req, res) => {
    return res.json({
        message: "Authenticated user",
        user: req.user
    });
});

export default router;