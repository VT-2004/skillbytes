from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from app.core.database import check_db
# Ensure ALL three routers are imported here
from app.api.v1 import exams, quiz, analytics 

app = FastAPI(title="SkillBytes Quiz API")

# Enable CORS so the React app can talk to the Backend
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# This runs when the server starts to verify MongoDB is connected
@app.on_event("startup")
async def startup_db_client():
    await check_db()

# Register the routers for the different features
app.include_router(exams.router, prefix="/api/v1", tags=["Exams"])
app.include_router(quiz.router, prefix="/api/v1", tags=["Quiz"])
app.include_router(analytics.router, prefix="/api/v1", tags=["Analytics"])

@app.get("/")
async def root():
    return {"message": "SkillBytes API is running"}