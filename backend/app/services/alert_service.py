from sqlalchemy.orm import Session
from app.models.alert import Alert
import uuid

class AlertService:
    @staticmethod
    def create_alert(db: Session, student_id: uuid.UUID, alert_type: str, message: str, teacher_id: uuid.UUID = None):
        db_alert = Alert(
            student_id=student_id,
            teacher_id=teacher_id,
            type=alert_type,
            message=message
        )
        db.add(db_alert)
        db.commit()
        # Here we could trigger a background task for Email (SendGrid)
        return db_alert

    @staticmethod
    def get_student_alerts(db: Session, student_id: uuid.UUID):
        return db.query(Alert).filter(Alert.student_id == student_id).order_by(Alert.created_at.desc()).all()

    @staticmethod
    def get_teacher_alerts(db: Session, teacher_id: uuid.UUID):
        return db.query(Alert).filter(Alert.teacher_id == teacher_id).order_by(Alert.created_at.desc()).all()

alert_service = AlertService()
