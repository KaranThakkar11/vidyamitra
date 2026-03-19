from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware

from app.api.resume import router as resume_router
from app.api.interview import router as interview_router
from app.api.career import router as career_router

app = FastAPI(title="VidyaMitra API", description="AI-Powered Career Agent Backend")

app.include_router(resume_router, prefix="/api/v1/resume", tags=["resume"])
app.include_router(interview_router, prefix="/api/v1/interview", tags=["interview"])
app.include_router(career_router, prefix="/api/v1/career", tags=["career"])

# Configure CORS
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"], # In production, replace with specific origins
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

@app.get("/")
async def root():
    return {"message": "Welcome to VidyaMitra API"}

@app.get("/health")
async def health_check():
    return {"status": "healthy"}

if __name__ == "__main__":
    import uvicorn
    uvicorn.run("main:app", host="0.0.0.0", port=8000, reload=True)
