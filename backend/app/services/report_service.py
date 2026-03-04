import pandas as pd
from weasyprint import HTML
from sqlalchemy.orm import Session
from app.models.user import User, UserRole
from app.models.quiz import Submission
from io import BytesIO, StringIO

class ReportService:
    @staticmethod
    def export_class_performance_csv(db: Session, teacher_id: uuid.UUID) -> str:
        # Get all students for this teacher (simplified: assume teacher's class_code)
        teacher = db.query(User).filter(User.id == teacher_id).first()
        if not teacher: return ""
        
        students = db.query(User).filter(User.class_code == teacher.class_code, User.role == UserRole.STUDENT).all()
        student_ids = [s.id for s in students]
        
        # Get their submissions
        submissions = db.query(Submission).filter(Submission.student_id.in_(student_ids)).all()
        
        data = []
        for s in submissions:
            student = next((st for st in students if st.id == s.student_id), None)
            data.append({
                "Student Name": student.name if student else "Unknown",
                "Email": student.email if student else "",
                "Score": s.score,
                "Submitted At": s.submitted_at.isoformat()
            })
            
        df = pd.DataFrame(data)
        output = StringIO()
        df.to_csv(output, index=False)
        return output.getvalue()

    @staticmethod
    def export_class_performance_pdf(db: Session, teacher_id: uuid.UUID) -> bytes:
        # Simplified HTML report
        csv_data = ReportService.export_class_performance_csv(db, teacher_id)
        df = pd.read_csv(StringIO(csv_data))
        
        html_out = f"<h1>Class Performance Report</h1>"
        html_out += df.to_html(classes='table table-striped')
        
        pdf_bytes = HTML(string=html_out).write_pdf()
        return pdf_bytes

import uuid
report_service = ReportService()
