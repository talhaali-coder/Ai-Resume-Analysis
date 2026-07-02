from fastapi import APIRouter, UploadFile, File

from app.schemas.response import ResumeResponse
from app.services.file_service import save_uploaded_file
from app.services.parser_service import extract_text
from app.services.ats_service import analyze_resume
from app.services.ai_service import improve_resume

router = APIRouter()


@router.post("/analyze-resume", response_model=ResumeResponse)
async def analyze(file: UploadFile = File(...)):

    file_path = save_uploaded_file(file)

    resume_text = extract_text(file_path)

    result = analyze_resume(resume_text)

    ai_suggestions = improve_resume(resume_text)

    return ResumeResponse(
        filename=file.filename,
        ats_score=result["score"],
        skills=result["skills"],
        missing_skills=result["missing"],
        suggestions=ai_suggestions,
    )