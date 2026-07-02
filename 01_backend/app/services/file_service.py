import os
import shutil
import uuid
from fastapi import UploadFile

UPLOAD_FOLDER = "uploads"


def save_uploaded_file(file: UploadFile) -> str:
    # Create uploads folder if it doesn't exist
    os.makedirs(UPLOAD_FOLDER, exist_ok=True)

    # Get file extension
    extension = os.path.splitext(file.filename)[1]

    # Generate unique filename
    unique_filename = f"{uuid.uuid4()}{extension}"

    # Full file path
    file_path = os.path.join(UPLOAD_FOLDER, unique_filename)

    # Save file
    with open(file_path, "wb") as buffer:
        shutil.copyfileobj(file.file, buffer)

    return file_path