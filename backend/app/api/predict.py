from fastapi import APIRouter, Depends, status
from sqlalchemy.orm import Session
from app.database import get_db
from app.schemas.prediction import PredictionRequest, PredictionResponse
from app.services.prediction_service import prediction_service
from app.api.deps import get_current_user
from app.models.user import User

router = APIRouter()

@router.post("/", response_model=PredictionResponse, status_code=status.HTTP_201_CREATED)
def predict_score(
    payload: PredictionRequest, 
    db: Session = Depends(get_db), 
    current_user: User = Depends(get_current_user)
):
    return prediction_service.run_prediction(
        db, 
        current_user, 
        payload.avg_study_hours, 
        payload.quiz_avg_score
    )

@router.get("/history", response_model=list[PredictionResponse])
def get_prediction_history(
    db: Session = Depends(get_db), 
    current_user: User = Depends(get_current_user)
):
    return prediction_service.get_user_history(db, current_user.id)
