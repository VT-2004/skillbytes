from pydantic import BaseModel, Field
from datetime import datetime

class AnalyticsEvent(BaseModel):
    event_type: str  # "page_view", "question_served", "answer_submitted", "quiz_complete"
    user_id: str = "dummy_user_1"
    timestamp: datetime = Field(default_factory=datetime.utcnow)
    metadata: dict = {} # For storing extra info like response_time or question_id