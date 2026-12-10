import express from "express";
import {
  completeAppointment,
  deleteAppointment,
  getAllAppointments,
  getAvailableSlots,
  getDoctorAppointments,
  postAppointment,
  updateAppointmentStatus,
} from "../controller/appointmentController.js";
import {
  isAdminAuthenticated,
  isDoctorAuthenticated,
  isPatientAuthenticated,
} from "../middlewares/auth.js";

const router = express.Router();

router.get("/slots", getAvailableSlots);
router.post("/post", isPatientAuthenticated, postAppointment);

router.get("/getall", isAdminAuthenticated, getAllAppointments);
router.put("/update/:id", isAdminAuthenticated, updateAppointmentStatus);
router.delete("/delete/:id", isAdminAuthenticated, deleteAppointment);

router.get("/doctor", isDoctorAuthenticated, getDoctorAppointments);
router.put("/doctor/:id/complete", isDoctorAuthenticated, completeAppointment);

export default router;
