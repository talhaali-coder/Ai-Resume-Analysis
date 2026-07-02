from fastapi import APIRouter, UploadFile, File
from fastapi import Depends
from sqlalchemy.orm import Session

from app.database.database import get_db
from app.crud.resume_crud import create_resume_history
from app.utils.file_handler import save_uploaded_file
from app.services.parser import extract_text
from app.services.ai_feedback import generate_ai_feedback

router = APIRouter()


@router.post("/upload")
async def upload_resume(
    file: UploadFile = File(...),
    db: Session = Depends(get_db)
):
    print("===== Upload Started =====")

    file_path = await save_uploaded_file(file)
    print("File saved:", file_path)

    resume_text = extract_text(file_path)
    print("Text extracted:", len(resume_text), "characters")

    if not resume_text.strip():
        print("No readable text found.")

        return {
            "success": False,
            "message": "No readable text found in the uploaded resume."
        }

    print("Sending resume to AI...")

    ai_analysis = generate_ai_feedback(resume_text)
    create_resume_history(
    db=db,
    filename=file.filename,
    analysis=ai_analysis
)

    print("AI response received.")
    print("===== Upload Finished =====")

    return {
        "success": True,
        "filename": file.filename,
        "characters": len(resume_text),
        "preview": resume_text[:500],
        "analysis": ai_analysis
    }