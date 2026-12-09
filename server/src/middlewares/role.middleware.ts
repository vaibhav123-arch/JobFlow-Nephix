import type { Request, Response, NextFunction } from "express";

type UserRole = "jobseeker" | "employer";

const authorizeRoles = (...allowedRoles: UserRole[]) => {
return (req: Request, res: Response, next: NextFunction) => {
if (!req.user || !allowedRoles.includes(req.user.role)) {
    return res.status(403).json({
        message: "You do not have permission to perform this action"
    });
  }
    return next();
};

};

export default authorizeRoles;