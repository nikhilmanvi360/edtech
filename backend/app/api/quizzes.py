from fastapi import APIRouter, Depends, HTTPException, status
from sqlalchemy.orm import Session
from app.database import get_db
from app.schemas.quiz import QuizRead, SubmissionCreate, SubmissionRead
from app.services.quiz_service import quiz_service
from app.api.deps import get_current_user
from app.models.user import User

router = APIRouter()

@router.get("/", response_model=list[QuizRead])
def get_available_quizzes(
    db: Session = Depends(get_db), 
    current_user: User = Depends(get_current_user)
):
    if not current_user.class_code:
        return []
    return quiz_service.get_student_quizzes(db, current_user.class_code)

@router.post("/submit", response_model=SubmissionRead)
def submit_quiz_answer(
    payload: SubmissionCreate, 
    db: Session = Depends(get_db), 
    current_user: User = Depends(get_current_user)
):
    try:
        return quiz_service.submit_quiz(db, current_user.id, payload)
    except Exception as e:
        raise HTTPException(status_code=400, detail=str(e))
