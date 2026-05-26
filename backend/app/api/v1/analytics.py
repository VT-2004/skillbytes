from fastapi import APIRouter
from app.core.database import db
from datetime import datetime, timedelta

router = APIRouter()

@router.get("/stats")
async def get_stats():
    # 1. Questions Answered (Total count)
    total_answered = await db.responses.count_documents({})

    # 2. Daily Active Users (Unique users today)
    today = datetime.utcnow().replace(hour=0, minute=0, second=0, microsecond=0)
    dau_count = len(await db.analytics.distinct("user_id", {"timestamp": {"$gte": today}}))

    # 3. Average Response Time
    pipeline = [
        {"$group": {"_id": None, "avg_time": {"$avg": "$duration_seconds"}}}
    ]
    avg_res = await db.responses.aggregate(pipeline).to_list(1)
    avg_time = round(avg_res[0]['avg_time'], 2) if avg_res else 0

    # 4. Questions Served (Total count from analytics log)
    total_served = await db.analytics.count_documents({"event_type": "answer_submitted"})

    return {
        "dau": dau_count or 1, # Default to 1 for demo
        "questions_answered": total_answered,
        "avg_response_time": f"{avg_time}s",
        "questions_served": total_served
    }