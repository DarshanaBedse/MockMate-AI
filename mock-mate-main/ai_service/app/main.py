from fastapi import FastAPI
from app.routers import resume, interview

app = FastAPI(title="MockMate AI Service")

app.include_router(resume.router, prefix="/resume", tags=["Resume"])
app.include_router(interview.router, prefix="/interview", tags=["Interview"])
