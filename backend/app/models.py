from sqlalchemy import Column, Integer, String, Float, ForeignKey, Text
from sqlalchemy.orm import relationship
from .database import Base

class Student(Base):
    __tablename__ = "students"

    id = Column(Integer, primary_key=True, index=True)
    name = Column(String(120), nullable=False)
    email = Column(String(120), unique=True, index=True, nullable=False)
    password = Column(String(255), nullable=False)
    branch = Column(String(80), nullable=True)
    cgpa = Column(Float, nullable=True)
    skills = Column(Text, nullable=True)
    projects = Column(Text, nullable=True)
    resume = Column(Text, nullable=True)

    applications = relationship("Application", back_populates="student")

class Recruiter(Base):
    __tablename__ = "recruiters"

    id = Column(Integer, primary_key=True, index=True)
    name = Column(String(120), nullable=False)
    email = Column(String(120), unique=True, index=True, nullable=False)
    password = Column(String(255), nullable=False)
    company = Column(String(140), nullable=True)
    role = Column(String(60), nullable=False, default="recruiter")

    jobs = relationship("Job", back_populates="recruiter")

class Job(Base):
    __tablename__ = "jobs"

    id = Column(Integer, primary_key=True, index=True)
    company_name = Column(String(140), nullable=False)
    role = Column(String(140), nullable=False)
    package = Column(String(80), nullable=False)
    eligibility_cgpa = Column(Float, nullable=False)
    description = Column(Text, nullable=True)
    recruiter_id = Column(Integer, ForeignKey("recruiters.id"), nullable=True)

    recruiter = relationship("Recruiter", back_populates="jobs")
    applications = relationship("Application", back_populates="job")

class Application(Base):
    __tablename__ = "applications"

    id = Column(Integer, primary_key=True, index=True)
    student_id = Column(Integer, ForeignKey("students.id"), nullable=False)
    job_id = Column(Integer, ForeignKey("jobs.id"), nullable=False)
    status = Column(String(60), default="Applied", nullable=False)

    student = relationship("Student", back_populates="applications")
    job = relationship("Job", back_populates="applications")
