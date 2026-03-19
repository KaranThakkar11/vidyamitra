from fastapi import APIRouter, UploadFile, File, HTTPException
from app.services.ai_service import ai_service
import io

router = APIRouter()

@router.post("/analyze")
async def analyze_resume(file: UploadFile = File(...)):
    if not file.filename.endswith(".pdf") and not file.filename.endswith(".txt"):
        raise HTTPException(status_code=400, detail="Only PDF and TXT files are supported.")
    
    content = await file.read()
    
    if file.filename.endswith(".pdf"):
        # Placeholder for PDF extraction logic
        # For now, we'll assume it's text or implement extraction
        from app.services.pdf_service import extract_text_from_pdf
        text = extract_text_from_pdf(io.BytesIO(content))
    else:
        text = content.decode("utf-8")

    analysis = await ai_service.analyze_resume(text)
    return {"analysis": analysis}
