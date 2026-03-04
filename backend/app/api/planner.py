from fastapi import APIRouter, Depends, status
from sqlalchemy.orm import Session
from app.database import get_db
from app.schemas.study import StudyLogCreate, StudyLogRead, StudySummary
from app.services.planner_service import planner_service
from app.api.deps import get_current_user
from app.models.user import User

router = APIRouter()

@router.post("/log", response_model=StudyLogRead, status_code=status.HTTP_201_CREATED)
def log_study_session(
    payload: StudyLogCreate, 
    db: Session = Depends(get_db), 
    current_user: User = Depends(get_current_user)
):
    return planner_service.log_hours(db, current_user.id, payload)

@router.get("/summary", response_model=StudySummary)
def get_my_summary(
    db: Session = Depends(get_db), 
    current_user: User = Depends(get_current_user)
):
    return planner_service.get_weekly_summary(db, current_user.id)
