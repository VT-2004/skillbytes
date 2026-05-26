from fastapi import APIRouter, Body
from app.core.database import db
from app.models.quiz_model import QuizResponse # This was likely missing!
from datetime import datetime
from bson import ObjectId

router = APIRouter()

# Helper to fix MongoDB ID
def fix_id(doc):
    doc["id"] = str(doc["_id"])
    del doc["_id"]
    return doc

@router.get("/questions/{chapter_id}")
async def get_questions(chapter_id: str):
    questions = await db.questions.find({"chapter_id": chapter_id}).to_list(100)
    return [fix_id(q) for q in questions]

@router.post("/submit-answer")
async def submit_answer(response: QuizResponse):
    # Convert Pydantic model to dictionary
    response_data = response.dict()
    
    # Add timestamp for DB storage
    response_data["created_at"] = datetime.utcnow()
    
    # Store in 'responses' collection
    result = await db.responses.insert_one(response_data)
    
    # Log an analytics event (Requirement: Track questions answered)
    await db.analytics.insert_one({
        "event_type": "answer_submitted",
        "timestamp": datetime.utcnow(),
        "metadata": {
            "duration": response.duration_seconds,
            "question_id": response.question_id
        }
    })
    
    return {"status": "success", "id": str(result.inserted_id)}