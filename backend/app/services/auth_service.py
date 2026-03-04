from sqlalchemy.orm import Session
from fastapi import HTTPException, status
from app.models.user import User, UserRole
from app.schemas.user import UserCreate
from app.utils.security import get_password_hash, verify_password, create_access_token, create_refresh_token
from app.schemas.token import Token
import uuid
import secrets
import string

class AuthService:
    @staticmethod
    def generate_class_code(length: int = 6) -> str:
        alphabet = string.ascii_uppercase + string.digits
        return ''.join(secrets.choice(alphabet) for _ in range(length))

    @staticmethod
    def get_user_by_email(db: Session, email: str) -> User | None:
        return db.query(User).filter(User.email == email).first()

    @staticmethod
    def register_user(db: Session, user_in: UserCreate) -> User:
        if AuthService.get_user_by_email(db, user_in.email):
            raise HTTPException(
                status_code=status.HTTP_400_BAD_REQUEST,
                detail="A user with this email already exists."
            )
        
        # Role-based logic
        class_code = user_in.class_code
        if user_in.role == UserRole.TEACHER:
            class_code = AuthService.generate_class_code()
        elif user_in.role == UserRole.STUDENT:
            if not class_code:
                raise HTTPException(
                    status_code=status.HTTP_400_BAD_REQUEST,
                    detail="Class code is required for students."
                )
            # Verify class code exists (teacher created)
            teacher_exists = db.query(User).filter(
                User.role == UserRole.TEACHER, 
                User.class_code == class_code
            ).first()
            if not teacher_exists:
                raise HTTPException(
                    status_code=status.HTTP_400_BAD_REQUEST,
                    detail="Invalid class code."
                )

        db_user = User(
            email=user_in.email,
            hashed_password=get_password_hash(user_in.password),
            name=user_in.name,
            role=user_in.role,
            class_code=class_code,
            avatar_url=user_in.avatar_url
        )
        db.add(db_user)
        db.commit()
        db.refresh(db_user)
        return db_user

    @staticmethod
    def authenticate_user(db: Session, email: str, password: str) -> User:
        user = AuthService.get_user_by_email(db, email)
        if not user or not verify_password(password, user.hashed_password):
            raise HTTPException(
                status_code=status.HTTP_401_UNAUTHORIZED,
                detail="Incorrect email or password",
                headers={"WWW-Authenticate": "Bearer"},
            )
        return user

    @staticmethod
    def create_user_tokens(user: User) -> Token:
        access_token = create_access_token(subject=user.id, role=user.role)
        refresh_token = create_refresh_token(subject=user.id)
        return Token(access_token=access_token, refresh_token=refresh_token)

auth_service = AuthService()
