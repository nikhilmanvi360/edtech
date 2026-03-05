from fastapi import APIRouter, Depends
from sqlalchemy.orm import Session
from app.database import get_db
from app.services.leaderboard_service import leaderboard_service
from app.api.deps import get_current_user
from app.models.user import User

router = APIRouter()

@router.get("/")
def get_leaderboard(
    db: Session = Depends(get_db),
    current_user: User = Depends(get_current_user)
):
    return leaderboard_service.get_global_leaderboard(db)
