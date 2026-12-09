import type { Request, Response, NextFunction } from "express";

type UserRole = "jobseeker" | "employer";

const authorizeRoles = (...allowedRoles: UserRole[]) => {

};