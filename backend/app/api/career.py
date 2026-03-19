from fastapi import APIRouter, HTTPException
from app.services.career_service import career_service
from pydantic import BaseModel

router = APIRouter()

class CareerRoadmapRequest(BaseModel):
    resume_text: str
    target_role: str

@router.post("/roadmap")
async def get_roadmap(data: CareerRoadmapRequest):
    roadmap = await career_service.get_career_roadmap(data.resume_text, data.target_role)
    return {"roadmap": roadmap}
