from sqlalchemy import Column, Integer, String, Float
from app.database import Base

class Student(Base):
    __tablename__ = "students"

    id = Column(Integer, primary_key=True, index=True)
    name = Column(String(100), nullable=False)
    roll_no = Column(String(20), unique=True, nullable=False)
    email = Column(String(100), unique=True, nullable=False)
    password = Column(String(255), nullable=False)
    branch = Column(String(50))
    cgpa = Column(Float)
    skills = Column(String(500))
    resume = Column(String(255))
    placement_status = Column(String(20), default="Not Placed")