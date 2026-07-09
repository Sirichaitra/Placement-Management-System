from pydantic import BaseModel, EmailStr

class StudentCreate(BaseModel):
    name: str
    roll_no: str
    email: EmailStr
    password: str
    branch: str
    cgpa: float
    skills: str
    resume: str


class StudentLogin(BaseModel):
    email: EmailStr
    password: str