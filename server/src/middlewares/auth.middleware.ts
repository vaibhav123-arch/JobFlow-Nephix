import type { Request, Response, NextFunction } from "express";
import jwt from "jsonwebtoken";

interface JwtPayload {
    id: string;
    role: "jobseeker" | "employer";
}

const authMiddleware = (
    req: Request,
    res: Response,
    next: NextFunction
) => {

    try{
        const authHeader = req.headers.authorization;

    if (!authHeader || !authHeader.startsWith("Bearer ")) {
        return res.status(401).json({
            message: "Authentication token required"
        });
    }

    const token = authHeader.split(" ")[1];

    const jwtSecret = process.env.JWT_SECRET;

    if (!jwtSecret) {
    throw new Error("JWT_SECRET is not configured");
    }
 
    const decoded = jwt.verify(token, jwtSecret) as JwtPayload;

    req.user = decoded;

    return next();
}catch(error) {
        return res.status(401).json({
            message: "Invalid or expired token"
        });
    }
};

export default authMiddleware;