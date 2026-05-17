# 🛡️ ComplaintDesk — Complaint & Issue Tracking System

A full-stack web application that allows users to raise complaints, track their status in real time, and receive updates from administrators.

## Running locally on 
   localhost:5173

## ✨ Features
- User registration & login with JWT authentication
- Submit complaints with category tags
- Real-time status tracking — Pending → In Progress → Resolved
- Admin dashboard to manage, update, and delete complaints
- Role-based access control (User vs Admin)
- Toast notifications on status updates
- Filter complaints by status

## 🛠️ Tech Stack
| Layer      | Technology                  |
|------------|-----------------------------|
| Frontend   | React.js + Tailwind CSS     |
| Backend    | Node.js + Express.js        |
| Database   | MongoDB Atlas               |
| Auth       | JSON Web Tokens (JWT)       |
| Deployment | Vercel (frontend) + Render (backend) |

## 🚀 Run Locally

### 1. Clone the repo
```bash
git clone https://github.com/amoolyaprakash13/complaint-tracker.git
cd complaint-tracker
```

### 2. Backend setup
```bash
cd backend
npm install
```
Create a `.env` file in the backend folder:
```
MONGO_URI=your_mongodb_connection_string
JWT_SECRET=your_secret_key
PORT=5000
```
```bash
npm run dev
```

### 3. Frontend setup
```bash
cd frontend
npm install
npm run dev
```

## 👤 Test Accounts
Register as a **User** to submit complaints.  
Register as an **Admin** (select Admin during signup) to manage all complaints.

---
Built as part of SkyForger Technologies internship project.