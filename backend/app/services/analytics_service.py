from sqlalchemy.orm import Session
from sqlalchemy import func
from app.models.study import StudyLog
from app.models.quiz import Submission
import uuid
from datetime import date, timedelta

class AnalyticsService:
    @staticmethod
    def get_student_performance_trend(db: Session, student_id: uuid.UUID, days: int = 30):
        start_date = date.today() - timedelta(days=days-1)
        
        # Study trend
        study_data = db.query(
            StudyLog.date, 
            func.sum(StudyLog.hours).label("hours")
        ).filter(
            StudyLog.user_id == student_id,
            StudyLog.date >= start_date
        ).group_by(StudyLog.date).order_by(StudyLog.date.asc()).all()
        
        # Quiz trend
        quiz_data = db.query(
            func.date(Submission.submitted_at).label("date"),
            func.avg(Submission.score).label("avg_score")
        ).filter(
            Submission.student_id == student_id,
            Submission.submitted_at >= start_date
        ).group_by(func.date(Submission.submitted_at)).order_by(func.date(Submission.submitted_at).asc()).all()
        
        return {
            "study_trend": [{"date": d.isoformat(), "hours": h} for d, h in study_data],
            "quiz_trend": [{"date": str(d), "score": round(s, 2)} for d, s in quiz_data]
        }

analytics_service = AnalyticsService()
