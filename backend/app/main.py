from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware

from app.database import Base, engine

from app.models.student import Student
from app.models.recruiter import Recruiter
from app.models.job import Job
from app.models.application import Application

from app.routers.student import router as student_router
from app.routers.recruiter import router as recruiter_router
from app.routers.job import router as job_router
from app.routers.application import router as application_router
from app.routers.dashboard import router as dashboard_router

Base.metadata.create_all(bind=engine)

app = FastAPI(title="Placement Management System")

# CORS
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# Routers
app.include_router(student_router)
app.include_router(recruiter_router)
app.include_router(job_router)
app.include_router(application_router)
app.include_router(dashboard_router)

@app.get("/")
def home():
    return {
        "message": "Placement Management System API Running"
    }