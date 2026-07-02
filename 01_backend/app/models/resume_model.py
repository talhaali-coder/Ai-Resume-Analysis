from sqlalchemy import Column
from sqlalchemy import Integer
from sqlalchemy import String
from sqlalchemy import Text
from sqlalchemy import DateTime

from datetime import datetime

from app.database.database import Base


class ResumeHistory(Base):

    __tablename__ = "resume_history"

    id = Column(
        Integer,
        primary_key=True,
        index=True
    )

    filename = Column(String)

    profession = Column(String)

    ats_score = Column(Integer)

    summary = Column(Text)

    skills = Column(Text)

    missing_skills = Column(Text)

    strengths = Column(Text)

    weaknesses = Column(Text)

    suggestions = Column(Text)

    created_at = Column(
        DateTime,
        default=datetime.utcnow
    )