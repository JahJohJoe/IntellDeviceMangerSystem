import shutil
import os
from fastapi import APIRouter, UploadFile, File
from pathlib import Path

router = APIRouter(prefix="/uploads", tags=["uploads"])

UPLOAD_DIR = Path("uploads")
UPLOAD_DIR.mkdir(exist_ok=True)

@router.post("/")
async def upload_file(file: UploadFile = File(...)):
    file_location = UPLOAD_DIR / file.filename
    with open(file_location, "wb+") as file_object:
        shutil.copyfileobj(file.file, file_object)
    
    # Return URL (assuming static mount at /static or /uploads)
    return {"url": f"/static/{file.filename}"}
