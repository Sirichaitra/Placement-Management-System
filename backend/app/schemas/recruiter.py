from pydantic import BaseModel, EmailStr

class RecruiterCreate(BaseModel):
    company_name: str
    email: EmailStr
    password: str



class RecruiterLogin(BaseModel):
    email: EmailStr
    password: str