# 🎓 EduVerse — Full Stack Course Selling Platform

EduVerse is a production-grade full-stack e-learning platform designed to enable seamless course creation, management, and purchase. The system supports multiple user roles with secure authentication, payment integration, and cloud-based media handling.

---

## 🧩 Key Features

### 👤 Authentication & Authorization

* Secure user authentication using JWT
* Role-based access control (Student, Instructor, Admin)
* Password hashing with bcrypt

### 📚 Course Management

* Instructors can create, update, and manage courses
* Students can browse and enrol in courses
* Admin dashboard for platform-level control

### 💳 Payment Integration

* Integrated Razorpay payment gateway
* Server-side signature verification for secure transactions

### ☁️ Media Handling

* Cloudinary integration for video and thumbnail uploads
* File validation (type & size) using Multer

### 📊 Dashboard System

* Separate dashboards for each role
* Real-time data rendering and user-specific access

---

## 🏗️ Tech Stack

### Frontend

* React.js
* TailwindCSS
* Redux

### Backend

* Node.js
* Express.js

### Database

* MongoDB (Atlas)

### Tools & Services

* JWT Authentication
* Razorpay API
* Cloudinary
* Multer
* Git & GitHub

### Deployment

* Frontend: Vercel
* Backend: Render

---

## 📂 Project Structure

```
EduVerse/
│── client/        # React frontend
│── server/         # Node.js + Express backend
│── README.md
```

---

## ⚙️ Installation & Setup

### 1. Clone the repository

```
git clone https://github.com/coderlucifer/EduVerse.git
cd EduVerse
```

### 2. Setup Backend

```
cd server
npm install
npm run dev
```

### 3. Setup Frontend

```
cd client
npm install
npm start
```

---

## 🔐 Environment Variables

Create a `.env` file in the backend folder and add:

```
PORT=5000
MONGO_URI=your_mongodb_connection_string
JWT_SECRET=your_secret_key
RAZORPAY_KEY=your_key
RAZORPAY_SECRET=your_secret
CLOUDINARY_NAME=your_cloud_name
CLOUDINARY_API_KEY=your_api_key
CLOUDINARY_API_SECRET=your_api_secret
```

---

## 📈 Highlights

* Built a scalable multi-role system with a clean API architecture
* Implemented secure payment flow with verification
* Designed a modular backend with middleware-based authentication
* Deployed a full-stack application with cloud services

---

## 🧠 Learnings

* Designing role-based access control systems
* Integrating third-party APIs (Razorpay, Cloudinary)
* Structuring scalable REST APIs
* End-to-end deployment of full-stack applications

---

## 🤝 Contributing

Contributions are welcome. Feel free to fork the repository and submit a pull request.

---

## 📬 Contact

* LinkedIn: https://www.linkedin.com/in/husain-dudhiya-a991a8290/
* GitHub: https://github.com/coderlucifer

---

## ⭐ Acknowledgements

This project was built as part of hands-on learning in full-stack development and system design.

---
