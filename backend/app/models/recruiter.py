from sqlalchemy import Column, Integer, String
from app.database import Base

class Recruiter(Base):
    __tablename__ = "recruiters"

    id = Column(Integer, primary_key=True, index=True)
    company_name = Column(String(100))
    email = Column(String(100), unique=True)
    password = Column(String(255))