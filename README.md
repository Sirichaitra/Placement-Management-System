# Placement Management System

A web-based placement management system built with React.js frontend and FastAPI backend using MySQL.

## Project Structure

- `frontend/`: ReactJS application
- `backend/`: FastAPI backend service

## Backend Setup

1. Create a Python virtual environment:
   ```powershell
   cd backend
   py -3 -m venv venv
   .\venv\Scripts\Activate.ps1
   py -3 -m pip install -r requirements.txt
   ```
2. Copy `.env.example` to `.env` and update MySQL settings.
3. Create the database and tables:
   ```powershell
   py -3 -c "from app.database import engine; from app import models; models.Base.metadata.create_all(bind=engine)"
   ```
4. Or run SQL scripts directly in MySQL:
   - `backend\create_tables.sql`
   - `backend\seed_data.sql`
5. Make sure MySQL is running and database credentials are valid.
6. Start the backend:
   ```powershell
   uvicorn app.main:app --reload
   ```

## Frontend Setup

1. Install dependencies:
   ```powershell
   cd frontend
   npm install
   ```
2. Start the React app:
   ```powershell
   npm start
   ```

## Default Endpoints

- `POST /register`
- `POST /login`
- `GET /jobs`
- `POST /apply`
- `GET /student/dashboard`
- `POST /job`
- `GET /applications`
- `GET /students`
- `PUT /student/profile`

## Notes

- Use `http://localhost:8000` for backend requests.
- React frontend runs on `http://localhost:3000`.
