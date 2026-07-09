from fastapi import APIRouter, Depends
from sqlalchemy.orm import Session

from app.database import get_db
from app.models.student import Student
from app.schemas.student import StudentCreate, StudentLogin
from app.auth.hash import hash_password, verify_password

router = APIRouter(
    prefix="/students",
    tags=["Students"]
)

# ----------------------------
# Student Registration
# ----------------------------
@router.post("/register")
def register_student(student: StudentCreate, db: Session = Depends(get_db)):

    existing_email = db.query(Student).filter(
        Student.email == student.email
    ).first()

    if existing_email:
        return {"error": "Email already exists"}

    existing_roll = db.query(Student).filter(
        Student.roll_no == student.roll_no
    ).first()

    if existing_roll:
        return {"error": "Roll Number already exists"}

    new_student = Student(
    name=student.name,
    roll_no=student.roll_no,
    email=student.email,
    password=hash_password(student.password),
    branch=student.branch,
    cgpa=student.cgpa
)

    db.add(new_student)
    db.commit()
    db.refresh(new_student)

    return {
        "message": "Student Registered Successfully",
        "student_id": new_student.id
    }


# ----------------------------
# Student Login
# ----------------------------
@router.post("/login")
def login_student(student: StudentLogin, db: Session = Depends(get_db)):

    existing_student = db.query(Student).filter(
        Student.email == student.email
    ).first()

    if not existing_student:
        return {"error": "Invalid Email"}

    if not verify_password(
        student.password,
        existing_student.password
    ):
        return {"error": "Invalid Password"}

    return {
        "message": "Login Successful",
        "student_id": existing_student.id,
        "name": existing_student.name
    }