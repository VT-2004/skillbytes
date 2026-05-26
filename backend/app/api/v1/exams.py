from fastapi import APIRouter, HTTPException
from app.core.database import db
from bson import ObjectId

router = APIRouter()

# Helper to convert MongoDB docs to JSON
def fix_id(doc):
    doc["id"] = str(doc["_id"])
    del doc["_id"]
    return doc

@router.get("/exams")
async def get_exams():
    exams = await db.exams.find().to_list(100)
    return [fix_id(exam) for exam in exams]

@router.get("/subjects/{exam_id}")
async def get_subjects(exam_id: str):
    subjects = await db.subjects.find({"exam_id": exam_id}).to_list(100)
    return [fix_id(subject) for subject in subjects]

@router.get("/chapters/{subject_id}")
async def get_chapters(subject_id: str):
    chapters = await db.chapters.find({"subject_id": subject_id}).to_list(100)
    return [fix_id(chapter) for chapter in chapters]