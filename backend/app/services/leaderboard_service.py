from sqlalchemy.orm import Session
from sqlalchemy import func, desc
from app.models.user import User, UserRole
from app.models.quiz import Submission
from app.models.prediction import Prediction

class LeaderboardService:
    @staticmethod
    def get_global_leaderboard(db: Session, limit: int = 50):
        # Rank by Quiz Average score
        results = db.query(
            User.name,
            User.role,
            func.avg(Submission.score).label("avg_score")
        ).join(Submission, User.id == Submission.student_id)\
         .group_by(User.id)\
         .order_by(desc("avg_score"))\
         .limit(limit).all()
        
        return [{"name": r.name, "score": round(r.avg_score, 2)} for r in results]

leaderboard_service = LeaderboardService()
