from pydantic import BaseModel, EmailStr, Field
from uuid import UUID
from datetime import datetime
from app.models.user import UserRole

class UserBase(BaseModel):
    email: EmailStr
    name: str
    role: UserRole = UserRole.STUDENT
    avatar_url: str | None = None

class UserCreate(UserBase):
    password: str
    class_code: str | None = None

class UserUpdate(BaseModel):
    name: str | None = None
    email: EmailStr | None = None
    avatar_url: str | None = None

class UserRead(UserBase):
    id: UUID
    class_code: str | None = None
    created_at: datetime

    class Config:
        from_attributes = True
