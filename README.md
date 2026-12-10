# ZeeCare: Hospital Management System

A MERN app with two front ends: a website where patients register and book appointments, and a dashboard where admins manage appointments, doctors and messages.

| Patient website | Admin dashboard |
| --- | --- |
| ![Patient website home page](docs/patient-site.png) | ![Admin login page](docs/admin-login.png) |

## Features

**Patients**
- Register, log in and book an appointment with a doctor by department
- Send a message to the hospital

**Admins**
- View all appointments and accept or reject them
- Add doctors, with photo upload to Cloudinary, and other admins
- Read patient messages

**Security**
- JWTs in HTTP-only cookies, with separate cookies for patients and admins
- Passwords hashed with bcrypt
- Role checks on every protected route

## Tech stack

React, Vite, Axios · Node.js, Express · MongoDB, Mongoose · Cloudinary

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
# 3. Admin dashboard: http://localhost:5174
cd dashboard
npm install
npm run dev
```

To make the first admin, register on the patient website, then change that user's `role` to `Admin` in MongoDB.

## Main API routes

Base URL: `/api/v1`

| Method | Route | Access |
| --- | --- | --- |
| POST | `/user/patient/register` | Public |
| POST | `/user/login` | Public |
| GET | `/user/doctors` | Public |
| POST | `/user/doctor/addnew` | Admin |
| POST | `/user/admin/addnew` | Admin |
| POST | `/appointment/post` | Patient |
| GET | `/appointment/getall` | Admin |
| PUT | `/appointment/update/:id` | Admin |
| DELETE | `/appointment/delete/:id` | Admin |
| POST | `/message/send` | Public |
| GET | `/message/getall` | Admin |

## Author

**Yaqoob Samoon** · [GitHub](https://github.com/Yaqoob-Samoon) · [LinkedIn](https://www.linkedin.com/in/yaqoob-samoon-2a981a265/)
