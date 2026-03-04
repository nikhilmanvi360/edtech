import joblib
import os
import numpy as np
from typing import Tuple

class ModelInference:
    def __init__(self, model_path: str = "app/ml/model.pkl"):
        self.model_path = model_path
        self.model = None
        self._load_model()

    def _load_model(self):
        if os.path.exists(self.model_path):
            self.model = joblib.load(self.model_path)
            print("ML Model loaded successfully")
        else:
            print(f"Warning: Model file not found at {self.model_path}")

    def predict(self, avg_study_hours: float, quiz_avg_score: float) -> Tuple[float, float, float]:
        if self.model is None:
            # Fallback very simple heuristic if model isn't trained yet
            prediction = (avg_study_hours * 5) + (quiz_avg_score * 0.5)
        else:
            X = np.array([[avg_study_hours, quiz_avg_score]])
            prediction = self.model.predict(X)[0]
        
        prediction = min(max(prediction, 0), 100)
        # 95% interval approximation (+/- 5 points)
        lower = max(prediction - 5, 0)
        upper = min(prediction + 5, 100)
        
        return round(float(prediction), 2), round(float(lower), 2), round(float(upper), 2)

    def get_risk_level(self, score: float) -> str:
        if score < 40:
            return "at_risk"
        elif score < 60:
            return "needs_attention"
        return "on_track"

inference = ModelInference()
