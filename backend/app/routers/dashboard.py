from fastapi import APIRouter, Depends
from sqlalchemy.orm import Session
from sqlalchemy import func

from app.database import get_db
from app.models.student import Student
from app.models.recruiter import Recruiter
from app.models.job import Job
from app.models.application import Application

router = APIRouter(
    prefix="/dashboard",
    tags=["Dashboard"]
)

@router.get("/summary")
def dashboard_summary(db: Session = Depends(get_db)):

    return {
        "total_students": db.query(Student).count(),
        "total_recruiters": db.query(Recruiter).count(),
        "total_jobs": db.query(Job).count(),
        "total_applications": db.query(Application).count()
    }


@router.get("/package-analysis")
def package_analysis(db: Session = Depends(get_db)):

    highest = db.query(func.max(Job.package)).scalar()
    lowest = db.query(func.min(Job.package)).scalar()
    average = db.query(func.avg(Job.package)).scalar()

    return {
        "highest_package": highest or 0,
        "lowest_package": lowest or 0,
        "average_package": round(average, 2) if average else 0
    }


@router.get("/company-stats")
def company_stats(db: Session = Depends(get_db)):

    recruiters = db.query(Recruiter).all()

    data = []

    for recruiter in recruiters:

        jobs = db.query(Job).filter(
            Job.recruiter_id == recruiter.id
        ).count()

        data.append({
            "company": recruiter.company_name,
            "jobs": jobs
        })

    return data