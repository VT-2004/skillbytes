from pydantic import BaseModel, Field
from typing import List, Optional
from datetime import datetime

class Exam(BaseModel):
    name: str

class Subject(BaseModel):
    exam_id: str
    name: str

class Chapter(BaseModel):
    subject_id: str
    name: str

class Question(BaseModel):
    chapter_id: str
    question_text: str
    options: List[str]  # e.g., ["A", "B", "C", "D"]
    correct_option: int # Index of the correct answer (0-3)

class QuizSession(BaseModel):
    user_id: str = "dummy_user_1"
    chapter_id: str
    start_time: datetime = Field(default_factory=datetime.utcnow)
    end_time: Optional[datetime] = None
    is_completed: bool = False

class QuizResponse(BaseModel):
    session_id: str
    question_id: str
    selected_option: int
    shown_timestamp: datetime
    submitted_timestamp: datetime
    duration_seconds: float  # Requirement: Store response duration