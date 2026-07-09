from fastapi import APIRouter, Depends
from sqlalchemy.orm import Session

from app.database import get_db
from app.models.application import Application
from app.models.student import Student
from app.models.job import Job
from app.schemas.application import ApplicationCreate

router = APIRouter(
    prefix="/applications",
    tags=["Applications"]
)

# Apply Job
@router.post("/apply")
def apply_job(
    application: ApplicationCreate,
    db: Session = Depends(get_db)
):
    student = db.query(Student).filter(
        Student.id == application.student_id
    ).first()

    if not student:
        return {"error": "Student not found"}

    job = db.query(Job).filter(
        Job.id == application.job_id
    ).first()

    if not job:
        return {"error": "Job not found"}

    existing = db.query(Application).filter(
        Application.student_id == application.student_id,
        Application.job_id == application.job_id
    ).first()

    if existing:
        return {"error": "Already Applied"}

    new_application = Application(
        student_id=application.student_id,
        job_id=application.job_id,
        status="Applied"
    )

    db.add(new_application)
    db.commit()
    db.refresh(new_application)

    return {
        "message": "Application Submitted",
        "application_id": new_application.id
    }

@router.get("/student/{student_id}")
def get_student_applications(
    student_id: int,
    db: Session = Depends(get_db)
):
    return db.query(Application).filter(
        Application.student_id == student_id
    ).all()

@router.get("/job/{job_id}")
def get_job_applications(
    job_id: int,
    db: Session = Depends(get_db)
):
    return db.query(Application).filter(
        Application.job_id == job_id
    ).all()