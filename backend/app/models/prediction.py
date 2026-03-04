from sqlalchemy import String, UUID, Float, ForeignKey, DateTime, func
from sqlalchemy.orm import Mapped, mapped_column
import uuid
from app.database import Base

class Prediction(Base):
    __tablename__ = "predictions"

    id: Mapped[uuid.UUID] = mapped_column(UUID(as_uuid=True), primary_key=True, default=uuid.uuid4)
    user_id: Mapped[uuid.UUID] = mapped_column(UUID(as_uuid=True), ForeignKey("users.id", ondelete="CASCADE"), nullable=False, index=True)
    avg_study_hours: Mapped[float] = mapped_column(Float, nullable=False)
    quiz_avg: Mapped[float] = mapped_column(Float, nullable=False)
    predicted_score: Mapped[float] = mapped_column(Float, nullable=False)
    lower_bound: Mapped[float] = mapped_column(Float)
    upper_bound: Mapped[float] = mapped_column(Float)
    risk_level: Mapped[str] = mapped_column(String(20)) # at_risk, needs_attention, on_track
    created_at: Mapped[DateTime] = mapped_column(DateTime(timezone=True), server_default=func.now(), index=True)
