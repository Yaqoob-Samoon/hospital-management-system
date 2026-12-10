import { catchAsyncErrors } from "../middlewares/catchAsyncErrors.js";
import ErrorHandler from "../middlewares/errorMiddleware.js";
import { Appointment } from "../models/appointmentSchema.js";
import { User } from "../models/userSchema.js";
import {
  ALL_SLOTS,
  clinicNow,
  getFreeSlots,
  isPast,
  isValidDate,
} from "../utils/slots.js";

const SLOT_TAKEN = "This time slot was just booked. Please choose another one.";
const isDuplicateKey = (error) => error.code === 11000;

// Free time slots for one doctor on one day
export const getAvailableSlots = catchAsyncErrors(async (req, res, next) => {
  const { doctorId, date } = req.query;
  if (typeof doctorId !== "string" || !isValidDate(date)) {
    return next(new ErrorHandler("Doctor And A Valid Date Are Required!", 400));
  }
  const booked = await Appointment.find({
    doctorId,
    appointment_date: date,
    slotActive: true,
  }).select("appointment_time");

  res.status(200).json({
    success: true,
    slots: getFreeSlots(
      date,
      booked.map((appointment) => appointment.appointment_time)
    ),
  });
});

export const postAppointment = catchAsyncErrors(async (req, res, next) => {
  const {
    firstName,
    lastName,
    email,
    phone,
    nic,
    dob,
    gender,
    appointment_date,
    appointment_time,
    doctorId,
    hasVisited,
    address,
  } = req.body;
  if (
    !firstName ||
    !lastName ||
    !email ||
    !phone ||
    !nic ||
    !dob ||
    !gender ||
    !appointment_date ||
    !appointment_time ||
    !doctorId ||
    !address
  ) {
    return next(new ErrorHandler("Please Fill Full Form!", 400));
  }
  if (
    !isValidDate(appointment_date) ||
    !ALL_SLOTS.includes(appointment_time) ||
    isPast(appointment_date, appointment_time)
  ) {
    return next(new ErrorHandler("Please Choose A Valid Future Time Slot!", 400));
  }
  const doctor = await User.findOne({ _id: String(doctorId), role: "Doctor" });
  if (!doctor) {
    return next(new ErrorHandler("Doctor not found", 404));
  }

  try {
    const appointment = await Appointment.create({
      firstName,
      lastName,
      email,
      phone,
      nic,
      dob,
      gender,
      appointment_date,
      appointment_time,
      department: doctor.doctorDepartment,
      doctor: { firstName: doctor.firstName, lastName: doctor.lastName },
      hasVisited,
      address,
      doctorId: doctor._id,
      patientId: req.user._id,
    });
    res.status(200).json({
      success: true,
      appointment,
      message: "Appointment Booked! Waiting For Approval.",
    });
  } catch (error) {
    if (isDuplicateKey(error)) return next(new ErrorHandler(SLOT_TAKEN, 409));
    throw error;
  }
});

export const getAllAppointments = catchAsyncErrors(async(req,res,next)=>{
    const appointments = await Appointment.find();
    res.status(200).json({
        success: true,
        appointments,
        });
});


// Admin: accept or reject an appointment
export const updateAppointmentStatus = catchAsyncErrors(async (req, res, next) => {
  const { status } = req.body;
  if (!["Pending", "Accepted", "Rejected"].includes(status)) {
    return next(new ErrorHandler("Invalid Status!", 400));
  }
  const appointment = await Appointment.findById(req.params.id);
  if (!appointment) {
    return next(new ErrorHandler("Appointment not found!", 404));
  }
  if (appointment.status === "Completed") {
    return next(new ErrorHandler("This Visit Is Already Completed!", 400));
  }
  try {
    // Rejecting frees the slot. Un-rejecting takes it back, if it is still free.
    await Appointment.updateOne(
      { _id: appointment._id },
      { status, slotActive: status !== "Rejected" }
    );
  } catch (error) {
    if (isDuplicateKey(error)) return next(new ErrorHandler(SLOT_TAKEN, 409));
    throw error;
  }
  res.status(200).json({
    success: true,
    message: "Appointment Status Updated!",
  });
});

// Doctor: only their own accepted and completed appointments
export const getDoctorAppointments = catchAsyncErrors(async (req, res, next) => {
  const appointments = await Appointment.find({
    doctorId: req.user._id,
    status: { $in: ["Accepted", "Completed"] },
  })
    .select("firstName lastName phone gender dob appointment_date appointment_time status hasVisited")
    .sort({ appointment_date: 1, appointment_time: 1 });
  res.status(200).json({
    success: true,
    today: clinicNow().slice(0, 10),
    appointments,
  });
});

// Doctor: mark one of their own accepted appointments as completed
export const completeAppointment = catchAsyncErrors(async (req, res, next) => {
  const mine = { _id: req.params.id, doctorId: req.user._id, status: "Accepted" };
  const appointment = await Appointment.findOne(mine);
  if (!appointment) {
    return next(new ErrorHandler("Appointment Not Found!", 404));
  }
  if (appointment.appointment_date > clinicNow().slice(0, 10)) {
    return next(new ErrorHandler("This Visit Has Not Happened Yet!", 400));
  }
  await Appointment.updateOne(mine, { status: "Completed" });
  res.status(200).json({
    success: true,
    message: "Visit Marked As Completed!",
  });
});

export const deleteAppointment = catchAsyncErrors(async (req, res, next) => {
    const { id } = req.params;
    const appointment = await Appointment.findById(id);
    if (!appointment) {
      return next(new ErrorHandler("Appointment Not Found!", 404));
    }
    await appointment.deleteOne();
    res.status(200).json({
      success: true,
      message: "Appointment Deleted!",
    });
  });