import pandas as pd
from sklearn.linear_model import LinearRegression
import joblib
import os

def train_model():
    # Mock data for initial training
    # columns: avg_study_hours, quiz_avg_score, exam_score (target)
    data = {
        'avg_study_hours': [1, 2, 3, 4, 5, 6, 7, 8, 9, 10],
        'quiz_avg_score': [40, 50, 55, 60, 70, 75, 80, 85, 90, 95],
        'exam_score': [35, 48, 52, 62, 72, 78, 82, 88, 92, 98]
    }
    df = pd.DataFrame(data)
    
    X = df[['avg_study_hours', 'quiz_avg_score']]
    y = df['exam_score']
    
    model = LinearRegression()
    model.fit(X, y)
    
    # Save the model
    os.makedirs('app/ml', exist_ok=True)
    joblib.dump(model, 'app/ml/model.pkl')
    print("Model trained and saved to app/ml/model.pkl")

if __name__ == "__main__":
    train_model()
