from fastapi import APIRouter, UploadFile, File, Form

from app.utils.file_handler import save_uploaded_file
from app.services.parser import extract_text
from app.services.job_matcher import match_resume

router = APIRouter()


@router.post("/match")
async def match(

    file: UploadFile = File(...),

    job_description: str = Form(...)

):

    file_path = await save_uploaded_file(file)

    resume_text = extract_text(file_path)

    result = match_resume(

        resume_text,

        job_description

    )

    return {

        "success": True,

        "resume_preview": resume_text[:500],

        **result

    }