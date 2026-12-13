# ...existing code...
from typing import Optional, List
from pydantic import BaseModel, EmailStr

class StudentBase(BaseModel):
    name: str
    email: EmailStr
    branch: str
    year: int
    cgpa: float
    skills: Optional[str] = None
    projects: Optional[str] = None
    resume: Optional[str] = None

class StudentCreate(StudentBase):
    password: str

class StudentLogin(BaseModel):
    email: EmailStr
    password: str

class StudentUpdate(BaseModel):
    name: Optional[str] = None
    branch: Optional[str] = None
    year: Optional[int] = None
    cgpa: Optional[float] = None
    skills: Optional[str] = None
    projects: Optional[str] = None
    resume: Optional[str] = None

class RecruiterCreate(BaseModel):
    name: str
    email: EmailStr
    password: str
    company: Optional[str] = None
    role: Optional[str] = "recruiter"

class JobCreate(BaseModel):
    company_name: str
    role: str
    package: str
    eligibility_cgpa: float
    description: Optional[str] = None

class ApplicationCreate(BaseModel):
    student_id: int
    job_id: int

class Token(BaseModel):
    access_token: str
    token_type: str
    role: str

class TokenData(BaseModel):
    id: Optional[int] = None
    role: Optional[str] = None

class JobOut(BaseModel):
    id: int
    company_name: str
    role: str
    package: str
    eligibility_cgpa: float
    description: Optional[str] = None

    class Config:
        orm_mode = True

class ApplicationOut(BaseModel):
    id: int
    student_id: int
    job_id: int
    status: str
    student_name: Optional[str] = None
    job_role: Optional[str] = None
    company_name: Optional[str] = None

    class Config:
        orm_mode = True

class StudentDashboardOut(BaseModel):
    total_applied: int
    total_shortlisted: int
    total_scheduled: int
    total_selected: int
    total_rejected: int
    applications: List[ApplicationOut]

    class Config:
        orm_mode = True
# ...existing