from fastapi import APIRouter, HTTPException
from app.services.interview_service import interview_service
from pydantic import BaseModel
from typing import List

router = APIRouter()

class InterviewStart(BaseModel):
    job_title: str
    level: str

class ChatMessage(BaseModel):
    role: str
    content: str

class InterviewFeedback(BaseModel):
    transcript: List[ChatMessage]

@router.post("/start")
async def start_interview(data: InterviewStart):
    first_question = await interview_service.start_interview(data.job_title, data.level)
    return {"message": first_question}

@router.post("/chat")
async def chat_interview(data: InterviewFeedback):
    prompt = f"Continue the interview based on the following transcript. Ask the next relevant question or provide a follow-up. Transcript: {data.transcript}"
    from app.services.ai_service import ai_service
    response = await ai_service.analyze_resume(prompt) # Re-using analyze_resume for generic completion
    return {"message": response}

@router.post("/feedback")
async def get_feedback(data: InterviewFeedback):
    feedback = await interview_service.get_feedback(data.transcript)
    return {"feedback": feedback}
