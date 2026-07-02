from pydantic import BaseModel
from datetime import datetime


class ResumeResponse(BaseModel):

    id: int

    filename: str

    profession: str

    ats_score: int

    summary: str

    skills: str

    missing_skills: str

    strengths: str

    weaknesses: str

    suggestions: str

    created_at: datetime

    class Config:

        from_attributes = True