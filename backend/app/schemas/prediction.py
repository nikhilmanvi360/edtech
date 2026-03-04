from pydantic import BaseModel
from datetime import datetime
from uuid import UUID

class PredictionRequest(BaseModel):
    avg_study_hours: float
    quiz_avg_score: float

class PredictionResponse(BaseModel):
    id: UUID
    predicted_score: float
    lower_bound: float
    upper_bound: float
    risk_level: str
    created_at: datetime

    class Config:
        from_attributes = True
