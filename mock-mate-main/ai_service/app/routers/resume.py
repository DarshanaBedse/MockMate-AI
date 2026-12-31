from fastapi import APIRouter, UploadFile, File, HTTPException
import os
import shutil
import uuid

from app.services.pdf_extractor import extract_text_from_pdf
from app.services.resume_parser import parse_resume_text

router = APIRouter()

UPLOAD_DIR = "uploads"
os.makedirs(UPLOAD_DIR, exist_ok=True)


@router.post("/parse")
async def parse_resume(file: UploadFile = File(...)):

    # Validate file type
    if not file.filename.endswith(".pdf"):
        raise HTTPException(
            status_code=400,
            detail="Only PDF files are allowed"
        )

    # Create unique filename
    unique_filename = f"{uuid.uuid4()}.pdf"
    file_path = os.path.join(UPLOAD_DIR, unique_filename)

    # Save file
    with open(file_path, "wb") as buffer:
        shutil.copyfileobj(file.file, buffer)

    try:
        # Extract text
        text = extract_text_from_pdf(file_path)

        # Parse structured data
        structured_data = parse_resume_text(text)

        return {
            "success": True,
            "parsed_data": structured_data
        }

    except Exception as e:
        raise HTTPException(
            status_code=500,
            detail=f"Resume parsing failed: {str(e)}"
        )
