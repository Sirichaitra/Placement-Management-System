from fastapi import Depends, FastAPI, HTTPException, status
from fastapi.middleware.cors import CORSMiddleware
from fastapi.security import OAuth2PasswordBearer
from sqlalchemy.orm import Session
from . import models, schemas, crud, auth
from .database import SessionLocal, engine

models.Base.metadata.create_all(bind=engine)

oauth2_scheme = OAuth2PasswordBearer(tokenUrl="/login")

app = FastAPI(title="Placement Management System")

app.add_middleware(
    CORSMiddleware,
    allow_origins=["http://localhost:3000"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)


def get_db():
    db = SessionLocal()
    try:
        yield db
    finally:
        db.close()


def get_current_user(token: str = Depends(oauth2_scheme), db: Session = Depends(get_db)):
    data = auth.decode_access_token(token)
    if not data or "sub" not in data or "role" not in data:
        raise HTTPException(status_code=status.HTTP_401_UNAUTHORIZED, detail="Invalid authentication token")
    if data["role"] == "student":
        user = crud.get_student_by_email(db, data["sub"])
    else:
        user = crud.get_recruiter_by_email(db, data["sub"])
    if not user:
        raise HTTPException(status_code=status.HTTP_401_UNAUTHORIZED, detail="User not found")
    return {"user": user, "role": data["role"]}

@app.post("/register", response_model=dict)
def register_student(student: schemas.StudentCreate, db: Session = Depends(get_db)):
    if crud.get_student_by_email(db, student.email) or crud.get_recruiter_by_email(db, student.email):
        raise HTTPException(status_code=400, detail="Email already registered")
    created = crud.create_student(db, student)
    return {"message": "Student registered successfully", "student_id": created.id}

@app.post("/register-recruiter", response_model=dict)
def register_recruiter(recruiter: schemas.RecruiterCreate, db: Session = Depends(get_db)):
    if crud.get_student_by_email(db, recruiter.email) or crud.get_recruiter_by_email(db, recruiter.email):
        raise HTTPException(status_code=400, detail="Email already registered")
    created = crud.create_recruiter(db, recruiter)
    return {"message": "Recruiter registered successfully", "recruiter_id": created.id}

@app.post("/login", response_model=schemas.Token)
def login(credentials: schemas.StudentLogin, db: Session = Depends(get_db)):
    student = crud.authenticate_student(db, credentials.email, credentials.password)
    if student:
        token = auth.create_access_token({"sub": student.email, "role": "student", "id": student.id})
        return {"access_token": token, "token_type": "bearer", "role": "student"}
    recruiter = crud.authenticate_recruiter(db, credentials.email, credentials.password)
    if recruiter:
        token = auth.create_access_token({"sub": recruiter.email, "role": recruiter.role or "recruiter", "id": recruiter.id})
        return {"access_token": token, "token_type": "bearer", "role": recruiter.role or "recruiter"}
    raise HTTPException(status_code=status.HTTP_401_UNAUTHORIZED, detail="Invalid credentials")

@app.get("/jobs", response_model=list[schemas.JobOut])
def list_jobs(db: Session = Depends(get_db)):
    return crud.get_jobs(db)

@app.post("/job", response_model=dict)
def post_job(job: schemas.JobCreate, current: dict = Depends(get_current_user), db: Session = Depends(get_db)):
    if current["role"] != "recruiter":
        raise HTTPException(status_code=403, detail="Only recruiters can post jobs")
    created = crud.create_job(db, job, recruiter_id=current["user"].id)
    return {"message": "Job posted successfully", "job_id": created.id}

@app.post("/apply", response_model=dict)
def apply(application: schemas.ApplicationCreate, current: dict = Depends(get_current_user), db: Session = Depends(get_db)):
    if current["role"] != "student":
        raise HTTPException(status_code=403, detail="Only students can apply to jobs")
    if current["user"].id != application.student_id:
        raise HTTPException(status_code=403, detail="Student may only apply with own profile")
    job = crud.get_job(db, application.job_id)
    if not job:
        raise HTTPException(status_code=404, detail="Job not found")
    if current["user"].cgpa is not None and current["user"].cgpa < job.eligibility_cgpa:
        raise HTTPException(status_code=400, detail="CGPA does not meet eligibility criteria")
    existing = crud.apply_job(db, application)
    if existing.id and existing.status == "Applied":
        return {"message": "Application recorded", "application_id": existing.id}
    return {"message": "Application recorded", "application_id": existing.id}

@app.get("/student/dashboard", response_model=schemas.StudentDashboardOut)
def student_dashboard(current: dict = Depends(get_current_user), db: Session = Depends(get_db)):
    if current["role"] != "student":
        raise HTTPException(status_code=403, detail="Only students may view this dashboard")
    data = crud.get_student_dashboard_data(db, current["user"].id)
    apps = []
    for application in data["applications"]:
        apps.append(
            schemas.ApplicationOut(
                id=application.id,
                student_id=application.student_id,
                job_id=application.job_id,
                status=application.status,
                student_name=application.student.name,
                job_role=application.job.role,
                company_name=application.job.company_name,
            )
        )
    return {
        "total_applied": data["total_applied"],
        "total_shortlisted": data["total_shortlisted"],
        "total_scheduled": data["total_scheduled"],
        "total_selected": data["total_selected"],
        "total_rejected": data["total_rejected"],
        "applications": apps,
    }

@app.get("/applications", response_model=list[schemas.ApplicationOut])
def list_applications(current: dict = Depends(get_current_user), db: Session = Depends(get_db)):
    if current["role"] == "student":
        applications = crud.get_applications(db, student_id=current["user"].id)
    else:
        applications = crud.get_applications(db)
    result = []
    for application in applications:
        result.append(
            schemas.ApplicationOut(
                id=application.id,
                student_id=application.student_id,
                job_id=application.job_id,
                status=application.status,
                student_name=application.student.name,
                job_role=application.job.role,
                company_name=application.job.company_name,
            )
        )
    return result

@app.get("/students", response_model=list[schemas.StudentBase])
def list_students(current: dict = Depends(get_current_user), db: Session = Depends(get_db)):
    if current["role"] not in {"recruiter", "officer", "student"}:
        raise HTTPException(status_code=403, detail="Unauthorized")
    students = crud.get_students(db)
    return [schemas.StudentBase(**{
        "name": student.name,
        "email": student.email,
        "branch": student.branch,
        "cgpa": student.cgpa,
        "skills": student.skills,
        "projects": student.projects,
        "resume": student.resume,
    }) for student in students]

@app.put("/student/profile", response_model=dict)
def update_profile(updates: schemas.StudentUpdate, current: dict = Depends(get_current_user), db: Session = Depends(get_db)):
    if current["role"] != "student":
        raise HTTPException(status_code=403, detail="Only students can update the profile")
    updated = crud.update_student_profile(db, current["user"], updates)
    return {"message": "Profile updated successfully", "student_id": updated.id}
