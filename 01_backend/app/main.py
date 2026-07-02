from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware

from app.database.database import Base, engine

# IMPORTANT: Import models BEFORE create_all()
from app.models.resume_model import ResumeHistory

from app.routers.upload import router as upload_router
from app.routers.match import router as match_router
from app.routers.history import router as history_router

# Create database tables
Base.metadata.create_all(bind=engine)

app = FastAPI(
    title="AI Resume Analyzer API"
)

# Enable CORS
app.add_middleware(
    CORSMiddleware,
    allow_origins=[
        "http://localhost:5173",
    ],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# Routers
app.include_router(upload_router)
app.include_router(match_router)
app.include_router(history_router)


@app.get("/")
def home():
    return {
        "message": "AI Resume Analyzer API Running"
    }