from sqlalchemy.orm import Session
from app.models.quiz import Quiz, Question, Submission, QuizStatus, QuizStatus as UserRole # Wait, UserRole comes from app.models.user
from app.models.user import User, UserRole
from app.schemas.quiz import QuizCreate, SubmissionCreate
import uuid

class QuizService:
    @staticmethod
    def create_quiz(db: Session, teacher_id: uuid.UUID, quiz_in: QuizCreate) -> Quiz:
        db_quiz = Quiz(
            teacher_id=teacher_id,
            title=quiz_in.title,
            description=quiz_in.description,
            time_limit_mins=quiz_in.time_limit_mins,
            due_date=quiz_in.due_date,
            status=QuizStatus.DRAFT
        )
        db.add(db_quiz)
        db.flush() # Get quiz ID
        
        for q in quiz_in.questions:
            db_q = Question(
                quiz_id=db_quiz.id,
                text=q.text,
                type=q.type,
                options=q.options,
                correct_answer=q.correct_answer
            )
            db.add(db_q)
            
        db.commit()
        db.refresh(db_quiz)
        return db_quiz

    @staticmethod
    def submit_quiz(db: Session, student_id: uuid.UUID, sub_in: SubmissionCreate) -> Submission:
        quiz = db.query(Quiz).filter(Quiz.id == sub_in.quiz_id).first()
        if not quiz: raise Exception("Quiz not found")
        
        # Calculate score
        correct_count = 0
        total_questions = len(quiz.questions)
        
        for q in quiz.questions:
            student_ans = sub_in.answers.get(str(q.id))
            if student_ans == q.correct_answer:
                correct_count += 1
        
        score = (correct_count / total_questions) * 100 if total_questions > 0 else 0
        
        db_sub = Submission(
            student_id=student_id,
            quiz_id=sub_in.quiz_id,
            answers=sub_in.answers,
            score=round(score, 2)
        )
        db.add(db_sub)
        db.commit()
        db.refresh(db_sub)
        return db_sub

    @staticmethod
    def get_teacher_quizzes(db: Session, teacher_id: uuid.UUID):
        return db.query(Quiz).filter(Quiz.teacher_id == teacher_id).all()

    @staticmethod
    def get_student_quizzes(db: Session, class_code: str):
        # find teacher with this class code
        teacher = db.query(User).filter(User.class_code == class_code, User.role == UserRole.TEACHER).first()
        if not teacher: return []
        return db.query(Quiz).filter(Quiz.teacher_id == teacher.id, Quiz.status == QuizStatus.PUBLISHED).all()

quiz_service = QuizService()
