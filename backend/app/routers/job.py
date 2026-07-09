from fastapi import APIRouter, Depends
from sqlalchemy.orm import Session

from app.database import get_db
from app.models.job import Job
from app.models.recruiter import Recruiter
from app.schemas.job import JobCreate

router = APIRouter(
    prefix="/jobs",
    tags=["Jobs"]
)


# -------------------------------
# Create Job
# -------------------------------
@router.post("/create")
def create_job(
    job: JobCreate,
    db: Session = Depends(get_db)
):

    recruiter = db.query(Recruiter).filter(
        Recruiter.id == job.recruiter_id
    ).first()

    if not recruiter:
        return {"error": "Recruiter not found"}

    new_job = Job(
        recruiter_id=job.recruiter_id,
        title=job.title,
        description=job.description,
        package=job.package,
        location=job.location
    )

    db.add(new_job)
    db.commit()
    db.refresh(new_job)

    return {
        "message": "Job Created Successfully",
        "job_id": new_job.id
    }


# -------------------------------
# View All Jobs
# -------------------------------
@router.get("/")
def get_jobs(db: Session = Depends(get_db)):

    jobs = db.query(Job).all()

    result = []

    for job in jobs:

        recruiter = db.query(Recruiter).filter(
            Recruiter.id == job.recruiter_id
        ).first()

        result.append({
            "id": job.id,
            "recruiter_id": job.recruiter_id,
            "title": job.title,
            "description": job.description,
            "package": job.package,
            "location": job.location,
            "company": recruiter.company_name if recruiter else ""
        })

    return result