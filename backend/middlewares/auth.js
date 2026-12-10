import { User } from "../models/userSchema.js";
import { catchAsyncErrors } from "./catchAsyncErrors.js";
import jwt from "jsonwebtoken";
import ErrorHandler from "../middlewares/errorMiddleware.js";

// Each role has its own cookie, so one browser can hold separate sessions
const requireRole = (role, cookieName) =>
  catchAsyncErrors(async (req, res, next) => {
    const token = req.cookies[cookieName];
    if (!token) {
      return next(new ErrorHandler(`${role} is not authenticated!`, 401));
    }
    const decoded = jwt.verify(token, process.env.JWT_SECRET_KEY);
    req.user = await User.findById(decoded.id);
    if (!req.user || req.user.role !== role) {
      return next(new ErrorHandler("Not authorized for this resource!", 403));
    }
    next();
  });

export const isAdminAuthenticated = requireRole("Admin", "adminToken");
export const isDoctorAuthenticated = requireRole("Doctor", "doctorToken");
export const isPatientAuthenticated = requireRole("Patient", "patientToken");
