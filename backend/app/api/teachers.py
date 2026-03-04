from fastapi import APIRouter, Depends, status
from sqlalchemy.orm import Session
from app.database import get_db
from app.schemas.quiz import QuizCreate, QuizRead
from app.services.quiz_service import quiz_service
from app.api.deps import RoleChecker
from app.models.user import User, UserRole

router = APIRouter()
teacher_only = RoleChecker([UserRole.TEACHER, UserRole.ADMIN])

@router.post("/quizzes", response_model=QuizRead, status_code=status.HTTP_201_CREATED)
def create_new_quiz(
    payload: QuizCreate, 
    db: Session = Depends(get_db), 
    current_user: User = Depends(teacher_only)
):
    return quiz_service.create_quiz(db, current_user.id, payload)

@router.get("/quizzes", response_model=list[QuizRead])
def get_my_quizzes(
    db: Session = Depends(get_db), 
    current_user: User = Depends(teacher_only)
):
    return quiz_service.get_teacher_quizzes(db, current_user.id)
