# ShifaCare: Hospital Management System

A MERN app for a fictional hospital in Karachi: a website where patients book appointments, and a staff dashboard for admins and doctors.

**Live:** [patient website](https://shifacare-gray.vercel.app) · [staff dashboard](https://shifacare-staff.vercel.app) · API on Render

> The API runs on Render's free plan, which sleeps when nobody uses it. If the first page takes up to a minute to load, that's the server waking up.

I started from a MERN tutorial project (ZeeCare), then rebuilt the design and added my own features. My changes are listed below.

## What I added

- **New design and identity.** New name, logo and a calm teal and sandstone palette chosen from research on healthcare colours. A jali lattice pattern and arch-shaped photo frames take their cue from Karachi architecture. All tutorial images and placeholder text are removed, and it works on phones.
- **Doctor profiles.** A Doctors page shows each doctor's photo, department and next free time today.
- **"Open today" board.** The home page shows real doctors and their next free slots from the booking API. Clicking a time opens the booking form with everything filled in.
- **Easier booking.** The form fills in the logged-in patient's details and shows a live summary of the appointment.
- **Time slots that can't be double-booked.** Patients pick a free 30-minute slot. A unique partial index in MongoDB rejects a second booking for the same doctor and time, even if two patients click at the same moment. Rejecting an appointment frees its slot.
- **Doctor portal.** Doctors log in to see only their own accepted appointments, split into today, upcoming and past, and mark visits as completed.
- **Real dashboard numbers** in place of hard-coded ones.
- **Security fixes.** Public sign-up can only create patients, and the public doctor list no longer exposes NIC, phone or email.

| Home page | Booking a time slot |
| --- | --- |
| ![Home page with the Open today board](docs/home.png) | ![Appointment form with free time slots](docs/booking.png) |

| Admin dashboard | Doctor portal |
| --- | --- |
| ![Admin dashboard with appointments](docs/admin-dashboard.png) | ![Doctor portal showing today's patients](docs/doctor-portal.png) |

Screenshots use sample data.

## Features

**Patients**
- Register, log in and book a free time slot with a doctor
- Send a message to the hospital

**Admins**
- View all appointments and accept or reject them
- Add doctors, with photo upload to Cloudinary, and other admins
- Read patient messages

**Doctors**
- See their own schedule and mark visits as completed

**Security**
- JWTs in HTTP-only cookies, with a separate cookie for each role
- Passwords hashed with bcrypt
- Role checks on every protected route

## Tech stack

React, Vite, Axios, React Router · Node.js, Express · MongoDB, Mongoose · Cloudinary

## Run it

You need Node.js and MongoDB. Use three terminals, and start the frontend before the dashboard so the ports match.

```bash
# 1. API: http://localhost:4000
cd backend
cp config/config.env.example config/config.env   # then fill in your values
npm install
npm start
```

```bash
# 2. Patient website: http://localhost:5173
cd frontend
npm install
npm run dev
```

```bash
# 3. Staff dashboard: http://localhost:5174
cd dashboard
npm install
npm run dev
```

To make the first admin, register on the patient website, then change that user's `role` to `Admin` in MongoDB.

## Deploy

- **Backend** on Render as a Node web service: root directory `backend`, build `npm install`, start `npm start`. Set the variables from `config/config.env.example` plus `NODE_ENV=production`.
- **Patient site** and **staff dashboard** on Vercel as two projects (root directories `frontend` and `dashboard`, Vite preset).

Each Vercel site forwards `/api/*` to the Render backend (see `vercel.json`), so the browser sees the API on the same domain. That keeps the login cookie first-party, which works in every browser, including Safari, which blocks third-party cookies.

The free Render plan sleeps after 15 minutes without traffic, so the first request after a break can take about a minute.

## Main API routes

Base URL: `/api/v1`

| Method | Route | Access |
| --- | --- | --- |
| POST | `/user/patient/register` | Public |
| POST | `/user/login` | Public |
| GET | `/user/doctors` | Public |
| POST | `/user/doctor/addnew` | Admin |
| POST | `/user/admin/addnew` | Admin |
| GET | `/user/doctors/details` | Admin |
| GET | `/appointment/slots?doctorId=&date=` | Public |
| POST | `/appointment/post` | Patient |
| GET | `/appointment/doctor` | Doctor |
| PUT | `/appointment/doctor/:id/complete` | Doctor |
| GET | `/appointment/getall` | Admin |
| PUT | `/appointment/update/:id` | Admin |
| DELETE | `/appointment/delete/:id` | Admin |
| POST | `/message/send` | Public |
| GET | `/message/getall` | Admin |

## Author

**Yaqoob Samoon** · [GitHub](https://github.com/Yaqoob-Samoon) · [LinkedIn](https://www.linkedin.com/in/yaqoob-samoon-2a981a265/)
