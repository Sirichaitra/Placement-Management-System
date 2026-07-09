# 🎓 Placement Management System

A Full Stack Placement Management System developed using **ReactJS, FastAPI, MySQL, SQLAlchemy, Bootstrap, and Chart.js**. The system streamlines the campus recruitment process by providing separate portals for students and recruiters, along with an analytics dashboard for placement statistics.

---

## 🚀 Features

### 👨‍🎓 Student Module
- Student Registration
- Student Login
- View Available Jobs
- Apply for Jobs
- Student Dashboard
- View Applied Jobs

### 🏢 Recruiter Module
- Recruiter Registration
- Recruiter Login
- Post New Jobs
- View Posted Jobs
- Recruiter Dashboard

### 📊 Dashboard
- Total Students
- Total Recruiters
- Total Jobs
- Total Applications
- Package Analysis
- Company-wise Job Statistics
- Interactive Bar Chart
- Interactive Pie Chart

---

## 🛠️ Tech Stack

### Frontend
- ReactJS
- React Router
- Bootstrap 5
- Axios
- Chart.js

### Backend
- FastAPI
- SQLAlchemy
- Pydantic
- Uvicorn

### Database
- MySQL

### Tools
- VS Code
- Git
- GitHub
- Postman

---

## 📁 Project Structure

```
Placement-Management-System
│
├── backend
│   ├── app
│   │   ├── auth
│   │   ├── models
│   │   ├── routers
│   │   ├── schemas
│   │   ├── database.py
│   │   └── main.py
│   │
│   ├── frontend
│   │   ├── src
│   │   │   ├── components
│   │   │   ├── pages
│   │   │   ├── services
│   │   │   └── styles
│   │   └── public
│   │
│   └── requirements.txt
│
├── README.md
└── .gitignore
```

---

## ✨ Project Workflow

```
Student Register
        ↓
Student Login
        ↓
View Jobs
        ↓
Apply Job
        ↓
Student Dashboard

Recruiter Register
        ↓
Recruiter Login
        ↓
Post Job
        ↓
Recruiter Dashboard

Dashboard
        ↓
Placement Analytics
```

---

## 📷 Screenshots

> Add screenshots inside a folder named **screenshots** and update the image paths.

### 🏠 Home Page

![Home](screenshots/home.png)

### 👨‍🎓 Student Dashboard

![Student Dashboard](screenshots/student-dashboard.png)

### 🏢 Recruiter Dashboard

![Recruiter Dashboard](screenshots/recruiter-dashboard.png)

### 💼 Jobs Page

![Jobs](screenshots/jobs.png)

### 📊 Analytics Dashboard

![Dashboard](screenshots/dashboard.png)

---

## ⚙️ Installation

### Clone Repository

```bash
git clone https://github.com/Sirichaitra/Placement-Management-System.git
```

### Backend

```bash
cd backend

python -m venv .venv

.venv\Scripts\activate

pip install -r requirements.txt

uvicorn app.main:app --reload --port 8001
```

---

### Frontend

```bash
cd frontend

npm install

npm run dev
```

---

## 🗄️ Database

- MySQL
- SQLAlchemy ORM

Create a database named:

```sql
CREATE DATABASE placement_db;
```

Update your database credentials in the `.env` file before running the application.

---

## 📌 API Endpoints

### Student

- POST `/students/register`
- POST `/students/login`

### Recruiter

- POST `/recruiters/register`
- POST `/recruiters/login`

### Jobs

- POST `/jobs/create`
- GET `/jobs`

### Applications

- POST `/applications/apply`
- GET `/applications/student/{student_id}`

### Dashboard

- GET `/dashboard/summary`
- GET `/dashboard/package-analysis`
- GET `/dashboard/company-stats`

---

## 🌟 Future Enhancements

- Resume Upload
- Resume Screening using AI
- Email Notifications
- JWT Authentication
- Role-Based Authorization
- Interview Scheduling
- Placement Eligibility Filter
- Admin Portal
- Search & Filter Jobs
- Dark Mode

---

## 📚 Learning Outcomes

- Built a complete Full Stack Web Application.
- Implemented REST APIs using FastAPI.
- Connected ReactJS with FastAPI using Axios.
- Designed and managed a relational database using MySQL.
- Developed responsive user interfaces with Bootstrap.
- Visualized placement statistics using Chart.js.
- Practiced Git and GitHub for version control.

---

## 👩‍💻 Author

**Siri Chaitra Tumpudi**

GitHub: https://github.com/Sirichaitra

---

## ⭐ Support

If you found this project useful, consider giving it a ⭐ on GitHub!