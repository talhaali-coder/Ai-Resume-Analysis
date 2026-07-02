from fastapi import APIRouter
from fastapi import Depends

from sqlalchemy.orm import Session

from app.database.database import get_db
from app.crud.resume_crud import get_resume_history
from app.crud.resume_crud import delete_resume
router = APIRouter(
    prefix="/history",
    tags=["History"]
)


@router.get("/")
def history(db: Session = Depends(get_db)):

    history = get_resume_history(db)

    return history
@router.delete("/{resume_id}")
def remove_resume(
    resume_id: int,
    db: Session = Depends(get_db)
):

    success = delete_resume(db, resume_id)

    if success:

        return {
            "message": "Resume deleted successfully."
        }

    return {
        "message": "Resume not found."
    }