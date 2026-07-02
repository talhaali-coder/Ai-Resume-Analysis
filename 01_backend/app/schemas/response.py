from pydantic import BaseModel
from typing import List


class ResumeResponse(BaseModel):
    filename: str
    ats_score: int
    skills: List[str]
    missing_skills: List[str]
    suggestions: List[str]