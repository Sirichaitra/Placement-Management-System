from sqlalchemy import Column, Integer, String, Float, ForeignKey
from app.database import Base

class Job(Base):
    __tablename__ = "jobs"

    id = Column(Integer, primary_key=True, index=True)
    recruiter_id = Column(Integer, ForeignKey("recruiters.id"))
    title = Column(String(100))
    description = Column(String(500))
    package = Column(Float)
    location = Column(String(100))