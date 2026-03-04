from app.database import Base
from app.models.user import User
from app.models.study import StudyLog
from app.models.prediction import Prediction
from app.models.quiz import Quiz, Question, Submission
from app.models.alert import Alert

# This file helps Alembic find all models via Base.metadata
