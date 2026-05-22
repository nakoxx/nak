import uuid
import enum
from datetime import datetime
from sqlalchemy import (
    Column, String, Boolean, SmallInteger, Text,
    DateTime, Enum as PgEnum, func,
)
from sqlalchemy.dialects.postgresql import UUID, JSONB
from database import Base


class UserRole(str, enum.Enum):
    admin   = "admin"
    manager = "manager"
    user    = "user"
    viewer  = "viewer"


class User(Base):
    __tablename__ = "cs_users"

    id          = Column(UUID(as_uuid=True), primary_key=True, default=uuid.uuid4)
    name        = Column(String(100), nullable=False)
    email       = Column(String(255), nullable=False)
    password_hash = Column(String(255), nullable=False)
    role        = Column(PgEnum(UserRole, name="user_role"), nullable=False, default=UserRole.user)
    dept        = Column(String(100))
    is_active   = Column(Boolean, nullable=False, default=True)

    # OTP
    otp_enabled             = Column(Boolean, nullable=False, default=False)
    otp_secret_enc          = Column(Text)
    otp_pending_secret_enc  = Column(Text)
    otp_backup_codes        = Column(JSONB)
    otp_enrolled_at         = Column(DateTime(timezone=True))

    # 로그인 이력 / 잠금
    last_login_at       = Column(DateTime(timezone=True))
    failed_login_count  = Column(SmallInteger, nullable=False, default=0)
    locked_until        = Column(DateTime(timezone=True))

    # 타임스탬프
    created_at  = Column(DateTime(timezone=True), nullable=False, server_default=func.now())
    updated_at  = Column(DateTime(timezone=True), nullable=False, server_default=func.now(), onupdate=func.now())
    deleted_at  = Column(DateTime(timezone=True))
