from sqlalchemy.orm import Session
from app.models.prediction import Prediction
from app.ml.inference import inference
from app.models.user import User
from app.services.alert_service import alert_service
import uuid

class PredictionService:
    @staticmethod
    def run_prediction(db: Session, user: User, avg_study_hours: float, quiz_avg: float) -> Prediction:
        score, lower, upper = inference.predict(avg_study_hours, quiz_avg)
        risk = inference.get_risk_level(score)
        
        db_prediction = Prediction(
            user_id=user.id,
            avg_study_hours=avg_study_hours,
            quiz_avg=quiz_avg,
            predicted_score=score,
            lower_bound=lower,
            upper_bound=upper,
            risk_level=risk
        )
        
        db.add(db_prediction)
        db.commit()
        db.refresh(db_prediction)
        
        # Trigger alert if risk is high
        if risk == "at_risk":
            alert_service.create_alert(
                db, 
                user.id, 
                "low_score_prediction", 
                f"Your predicted score is {score}. Consider reviewing your study plan."
            )
        
        return db_prediction

    @staticmethod
    def get_user_history(db: Session, user_id: uuid.UUID, limit: int = 10):
        return db.query(Prediction).filter(Prediction.user_id == user_id)\
            .order_by(Prediction.created_at.desc()).limit(limit).all()

prediction_service = PredictionService()
