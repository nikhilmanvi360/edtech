from pydantic import BaseModel
from datetime import date, datetime
from uuid import UUID

class StudyLogCreate(BaseModel):
    date: date
    hours: float
    subject_tag: str | None = None

class StudyLogRead(StudyLogCreate):
    id: UUID
    user_id: UUID
    created_at: datetime

    class Config:
        from_attributes = True

class StudySummary(BaseModel):
    total_hours_last_7_days: float
    avg_hours_daily: float
    current_streak: int
    weekly_history: list[dict] # [{date: '2026-03-01', hours: 2.5}, ...]
