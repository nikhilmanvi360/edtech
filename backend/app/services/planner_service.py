from sqlalchemy.orm import Session
from sqlalchemy import func
from datetime import date, timedelta
from app.models.study import StudyLog
from app.schemas.study import StudyLogCreate
import uuid

class PlannerService:
    @staticmethod
    def log_hours(db: Session, user_id: uuid.UUID, log_in: StudyLogCreate) -> StudyLog:
        # Check if log for this date exists
        existing = db.query(StudyLog).filter(
            StudyLog.user_id == user_id, 
            StudyLog.date == log_in.date
        ).first()
        
        if existing:
            existing.hours += log_in.hours
            db.commit()
            db.refresh(existing)
            return existing
            
        db_log = StudyLog(
            user_id=user_id,
            date=log_in.date,
            hours=log_in.hours,
            subject_tag=log_in.subject_tag
        )
        db.add(db_log)
        db.commit()
        db.refresh(db_log)
        return db_log

    @staticmethod
    def calculate_streak(db: Session, user_id: uuid.UUID) -> int:
        logs = db.query(StudyLog).filter(StudyLog.user_id == user_id)\
            .order_by(StudyLog.date.desc()).all()
        
        if not logs: return 0
        
        streak = 0
        current_date = date.today()
        
        # Check if they studied today or yesterday to continue streak
        last_log_date = logs[0].date
        if last_log_date < current_date - timedelta(days=1):
            return 0
            
        expected_date = last_log_date
        for log in logs:
            if log.date == expected_date:
                streak += 1
                expected_date -= timedelta(days=1)
            else:
                break
        return streak

    @staticmethod
    def get_weekly_summary(db: Session, user_id: uuid.UUID):
        today = date.today()
        seven_days_ago = today - timedelta(days=6)
        
        logs = db.query(StudyLog).filter(
            StudyLog.user_id == user_id,
            StudyLog.date >= seven_days_ago
        ).order_by(StudyLog.date.asc()).all()
        
        total_hours = sum(l.hours for l in logs)
        history = []
        for i in range(7):
            day = seven_days_ago + timedelta(days=i)
            hours = next((l.hours for l in logs if l.date == day), 0)
            history.append({"date": day.isoformat(), "hours": hours})
            
        return {
            "total_hours_last_7_days": round(total_hours, 1),
            "avg_hours_daily": round(total_hours / 7, 1),
            "current_streak": PlannerService.calculate_streak(db, user_id),
            "weekly_history": history
        }

planner_service = PlannerService()
