from pydantic import BaseModel

class ApplicationCreate(BaseModel):
    student_id: int
    job_id: int