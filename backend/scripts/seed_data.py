import asyncio
from motor.motor_asyncio import AsyncIOMotorClient
import datetime

# Connection
client = AsyncIOMotorClient("mongodb://localhost:27017")
db = client.skill_bytes_db

async def seed():
    print("Cleaning database...")
    await db.exams.delete_many({})
    await db.subjects.delete_many({})
    await db.chapters.delete_many({})
    await db.questions.delete_many({})

    # 1. Create an Exam
    exam = await db.exams.insert_one({"name": "Engineering Entrance"})
    exam_id = str(exam.inserted_id)

    # 2. Create a Subject
    subject = await db.subjects.insert_one({"exam_id": exam_id, "name": "Physics"})
    subject_id = str(subject.inserted_id)

    # 3. Create a Chapter
    chapter = await db.chapters.insert_one({"subject_id": subject_id, "name": "Thermodynamics"})
    chapter_id = str(chapter.inserted_id)

    # 4. Create dummy Questions
    questions = [
        {
            "chapter_id": chapter_id,
            "question_text": "What is the First Law of Thermodynamics?",
            "options": ["Energy conservation", "Entropy increase", "Absolute zero", "None"],
            "correct_option": 0
        },
        {
            "chapter_id": chapter_id,
            "question_text": "Which property remains constant in an isothermal process?",
            "options": ["Pressure", "Volume", "Temperature", "Entropy"],
            "correct_option": 2
        }
    ]
    await db.questions.insert_many(questions)
    
    print("Dummy data seeded successfully!")

if __name__ == "__main__":
    asyncio.run(seed())