from sqlalchemy.orm import Session
from . import models, schemas
from .auth import get_password_hash, verify_password


def get_student_by_email(db: Session, email: str):
    return db.query(models.Student).filter(models.Student.email == email).first()


def get_recruiter_by_email(db: Session, email: str):
    return db.query(models.Recruiter).filter(models.Recruiter.email == email).first()


def create_student(db: Session, student: schemas.StudentCreate):
    db_student = models.Student(
        name=student.name,
        email=student.email,
        password=get_password_hash(student.password),
        branch=student.branch,
        cgpa=student.cgpa,
        skills=student.skills,
        projects=student.projects,
        resume=student.resume,
    )
    db.add(db_student)
    db.commit()
    db.refresh(db_student)
    return db_student


def create_recruiter(db: Session, recruiter: schemas.RecruiterCreate):
    db_recruiter = models.Recruiter(
        name=recruiter.name,
        email=recruiter.email,
        password=get_password_hash(recruiter.password),
        company=recruiter.company,
        role=recruiter.role or "recruiter",
    )
    db.add(db_recruiter)
    db.commit()
    db.refresh(db_recruiter)
    return db_recruiter


def authenticate_student(db: Session, email: str, password: str):
    student = get_student_by_email(db, email)
    if student and verify_password(password, student.password):
        return student
    return None


def authenticate_recruiter(db: Session, email: str, password: str):
    recruiter = get_recruiter_by_email(db, email)
    if recruiter and verify_password(password, recruiter.password):
        return recruiter
    return None


def get_jobs(db: Session):
    return db.query(models.Job).all()


def get_job(db: Session, job_id: int):
    return db.query(models.Job).filter(models.Job.id == job_id).first()


def create_job(db: Session, job: schemas.JobCreate, recruiter_id: int | None = None):
    db_job = models.Job(
        company_name=job.company_name,
        role=job.role,
        package=job.package,
        eligibility_cgpa=job.eligibility_cgpa,
        description=job.description,
        recruiter_id=recruiter_id,
    )
    db.add(db_job)
    db.commit()
    db.refresh(db_job)
    return db_job


def apply_job(db: Session, application: schemas.ApplicationCreate):
    existing = (
        db.query(models.Application)
        .filter(models.Application.student_id == application.student_id)
        .filter(models.Application.job_id == application.job_id)
        .first()
    )
    if existing:
        return existing
    db_app = models.Application(
        student_id=application.student_id,
        job_id=application.job_id,
        status="Applied",
    )
    db.add(db_app)
    db.commit()
    db.refresh(db_app)
    return db_app


def get_applications(db: Session, student_id: int | None = None):
    query = db.query(models.Application).join(models.Job).join(models.Student)
    if student_id:
        query = query.filter(models.Application.student_id == student_id)
    return query.all()


def get_students(db: Session):
    return db.query(models.Student).all()


def update_student_profile(db: Session, student: models.Student, updates: schemas.StudentUpdate):
    for field, value in updates.dict(exclude_unset=True).items():
        setattr(student, field, value)
    db.add(student)
    db.commit()
    db.refresh(student)
    return student


def get_student_dashboard_data(db: Session, student_id: int):
    applications = (
        db.query(models.Application)
        .join(models.Job)
        .filter(models.Application.student_id == student_id)
        .all()
    )
    total_applied = sum(1 for app in applications if app.status == "Applied")
    total_shortlisted = sum(1 for app in applications if app.status == "Shortlisted")
    total_scheduled = sum(1 for app in applications if app.status == "Interview Scheduled")
    total_selected = sum(1 for app in applications if app.status == "Selected")
    total_rejected = sum(1 for app in applications if app.status == "Rejected")
    return {
        "total_applied": total_applied,
        "total_shortlisted": total_shortlisted,
        "total_scheduled": total_scheduled,
        "total_selected": total_selected,
        "total_rejected": total_rejected,
        "applications": applications,
    }
