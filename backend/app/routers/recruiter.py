from fastapi import APIRouter, Depends
from sqlalchemy.orm import Session
from app.schemas.recruiter import RecruiterLogin
from app.database import get_db
from app.models.recruiter import Recruiter
from app.schemas.recruiter import RecruiterCreate

router = APIRouter(
    prefix="/recruiters",
    tags=["Recruiters"]
)

@router.post("/register")
def register_recruiter(
    recruiter: RecruiterCreate,
    db: Session = Depends(get_db)
):

    existing = db.query(Recruiter).filter(
        Recruiter.email == recruiter.email
    ).first()

    if existing:
        return {"error": "Email already exists"}

    new_recruiter = Recruiter(
        company_name=recruiter.company_name,
        email=recruiter.email,
        password=recruiter.password
    )

    db.add(new_recruiter)
    db.commit()
    db.refresh(new_recruiter)

    return {
        "message": "Recruiter Registered Successfully",
        "recruiter_id": new_recruiter.id
    }

@router.post("/login")
def login_recruiter(
    recruiter: RecruiterLogin,
    db: Session = Depends(get_db)
):

    existing = db.query(Recruiter).filter(
        Recruiter.email == recruiter.email
    ).first()

    if not existing:
        return {"error": "Invalid Email"}

    if existing.password != recruiter.password:
        return {"error": "Invalid Password"}

    return {
        "message": "Login Successful",
        "recruiter_id": existing.id,
        "company": existing.company_name
    }