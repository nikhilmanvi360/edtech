from sqlalchemy import String, UUID, Boolean, ForeignKey, DateTime, func
from sqlalchemy.orm import Mapped, mapped_column
import uuid
from app.database import Base

class Alert(Base):
    __tablename__ = "alerts"

    id: Mapped[uuid.UUID] = mapped_column(UUID(as_uuid=True), primary_key=True, default=uuid.uuid4)
    student_id: Mapped[uuid.UUID] = mapped_column(UUID(as_uuid=True), ForeignKey("users.id", ondelete="CASCADE"), nullable=False, index=True)
    teacher_id: Mapped[uuid.UUID] = mapped_column(UUID(as_uuid=True), ForeignKey("users.id"), nullable=True, index=True)
    type: Mapped[str] = mapped_column(String(50), nullable=False) # low_score, streak_broken, teacher_nudge
    message: Mapped[str] = mapped_column(String(500), nullable=False)
    seen: Mapped[bool] = mapped_column(Boolean, default=False)
    created_at: Mapped[DateTime] = mapped_column(DateTime(timezone=True), server_default=func.now(), index=True)
