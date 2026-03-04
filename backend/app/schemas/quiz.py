from pydantic import BaseModel, ConfigDict
from datetime import datetime
from uuid import UUID
from app.models.quiz import QuizStatus

class QuestionBase(BaseModel):
    text: str
    type: str # mcq, truefalse
    options: list[str] | None = None
    correct_answer: str

class QuestionCreate(QuestionBase):
    pass

class QuestionRead(QuestionBase):
    id: UUID
    
    model_config = ConfigDict(from_attributes=True)

class QuizBase(BaseModel):
    title: str
    description: str | None = None
    time_limit_mins: int = 30
    due_date: datetime | None = None

class QuizCreate(QuizBase):
    questions: list[QuestionCreate]

class QuizRead(QuizBase):
    id: UUID
    teacher_id: UUID
    status: QuizStatus
    created_at: datetime
    question_count: int

    model_config = ConfigDict(from_attributes=True)

class SubmissionCreate(BaseModel):
    quiz_id: UUID
    answers: dict[str, str] # question_id -> answer_text

class SubmissionRead(BaseModel):
    id: UUID
    student_id: UUID
    quiz_id: UUID
    score: float
    submitted_at: datetime

    model_config = ConfigDict(from_attributes=True)
