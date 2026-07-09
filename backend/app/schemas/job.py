from pydantic import BaseModel

class JobCreate(BaseModel):
    recruiter_id: int
    title: str
    description: str
    package: float
    location: str