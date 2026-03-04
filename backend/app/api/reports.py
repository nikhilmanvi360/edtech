from fastapi import APIRouter, Depends, Response
from sqlalchemy.orm import Session
from app.database import get_db
from app.services.report_service import report_service
from app.api.deps import RoleChecker
from app.models.user import User, UserRole

router = APIRouter()
teacher_only = RoleChecker([UserRole.TEACHER, UserRole.ADMIN])

@router.get("/export/csv")
def export_csv(db: Session = Depends(get_db), current_user: User = Depends(teacher_only)):
    csv_content = report_service.export_class_performance_csv(db, current_user.id)
    return Response(
        content=csv_content,
        media_type="text/csv",
        headers={"Content-Disposition": "attachment; filename=report.csv"}
    )

@router.get("/export/pdf")
def export_pdf(db: Session = Depends(get_db), current_user: User = Depends(teacher_only)):
    pdf_content = report_service.export_class_performance_pdf(db, current_user.id)
    return Response(
        content=pdf_content,
        media_type="application/pdf",
        headers={"Content-Disposition": "attachment; filename=report.pdf"}
    )
