import json

from sqlalchemy.orm import Session

from app.models.resume_model import ResumeHistory


def create_resume_history(
    db: Session,
    filename: str,
    analysis: dict
):

    resume = ResumeHistory(

        filename=filename,

        profession=analysis.get("profession"),

        ats_score=analysis.get("ats_score"),

        summary=analysis.get("summary"),

        skills=json.dumps(
            analysis.get("skills", [])
        ),

        missing_skills=json.dumps(
            analysis.get("missing_skills", [])
        ),

        strengths=json.dumps(
            analysis.get("strengths", [])
        ),

        weaknesses=json.dumps(
            analysis.get("weaknesses", [])
        ),

        suggestions=json.dumps(
            analysis.get("suggestions", [])
        )

    )

    db.add(resume)

    db.commit()

    db.refresh(resume)

    return resume


def get_resume_history(db: Session):

    return db.query(ResumeHistory).order_by(
        ResumeHistory.created_at.desc()
    ).all()
def delete_resume(db: Session, resume_id: int):

    resume = db.query(ResumeHistory).filter(
        ResumeHistory.id == resume_id
    ).first()

    if resume:

        db.delete(resume)

        db.commit()

        return True

    return False    