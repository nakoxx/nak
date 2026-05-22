from datetime import datetime
from typing import Optional
from uuid import UUID

from fastapi import APIRouter, Depends, HTTPException, Query, status
from passlib.context import CryptContext

pwd_context = CryptContext(schemes=["bcrypt"], deprecated="auto")
from pydantic import BaseModel, EmailStr
from sqlalchemy import or_, func
from sqlalchemy.orm import Session

from database import get_db
from dependencies import require_role
from models.user import User, UserRole

router = APIRouter(
    prefix="/admin/users",
    tags=["admin"],
    dependencies=[Depends(require_role(UserRole.admin, UserRole.manager))],
)


# ── Schemas ──────────────────────────────────────────────────

class UserOut(BaseModel):
    id:             UUID
    name:           str
    email:          str
    role:           UserRole
    dept:           Optional[str]
    is_active:      bool
    otp_enabled:    bool
    last_login_at:  Optional[datetime]
    created_at:     datetime

    model_config = {"from_attributes": True}


class UserListResponse(BaseModel):
    total:  int
    page:   int
    size:   int
    items:  list[UserOut]


class UserCreateRequest(BaseModel):
    name:       str
    email:      EmailStr
    password:   str
    role:       UserRole = UserRole.user
    dept:       Optional[str] = None
    is_active:  bool = True


class UserUpdateRequest(BaseModel):
    name:       Optional[str]       = None
    role:       Optional[UserRole]  = None
    dept:       Optional[str]       = None
    is_active:  Optional[bool]      = None


# ── Endpoints ────────────────────────────────────────────────

@router.get("", response_model=UserListResponse)
def list_users(
    page:       int             = Query(1, ge=1),
    size:       int             = Query(20, ge=1, le=100),
    search:     Optional[str]   = Query(None),
    role:       Optional[UserRole] = Query(None),
    is_active:  Optional[bool]  = Query(None),
    db:         Session         = Depends(get_db),
):
    q = db.query(User).filter(User.deleted_at.is_(None))

    if search:
        like = f"%{search}%"
        q = q.filter(or_(User.name.ilike(like), User.email.ilike(like), User.dept.ilike(like)))
    if role is not None:
        q = q.filter(User.role == role)
    if is_active is not None:
        q = q.filter(User.is_active == is_active)

    total = q.count()
    items = q.order_by(User.created_at.desc()).offset((page - 1) * size).limit(size).all()

    return UserListResponse(total=total, page=page, size=size, items=items)


@router.post("", response_model=UserOut, status_code=status.HTTP_201_CREATED)
def create_user(body: UserCreateRequest, db: Session = Depends(get_db)):
    # 이메일 중복 체크
    exists = db.query(User).filter(User.email == body.email, User.deleted_at.is_(None)).first()
    if exists:
        raise HTTPException(status_code=400, detail="이미 사용 중인 이메일입니다.")

    user = User(
        name=body.name,
        email=body.email,
        password_hash=pwd_context.hash(body.password),
        role=body.role,
        dept=body.dept,
        is_active=body.is_active,
    )
    db.add(user)
    db.commit()
    db.refresh(user)
    return user


@router.get("/{user_id}", response_model=UserOut)
def get_user(user_id: UUID, db: Session = Depends(get_db)):
    user = db.query(User).filter(User.id == user_id, User.deleted_at.is_(None)).first()
    if not user:
        raise HTTPException(status_code=404, detail="사용자를 찾을 수 없습니다.")
    return user


@router.patch("/{user_id}", response_model=UserOut)
def update_user(user_id: UUID, body: UserUpdateRequest, db: Session = Depends(get_db)):
    user = db.query(User).filter(User.id == user_id, User.deleted_at.is_(None)).first()
    if not user:
        raise HTTPException(status_code=404, detail="사용자를 찾을 수 없습니다.")

    for field, value in body.model_dump(exclude_none=True).items():
        setattr(user, field, value)

    db.commit()
    db.refresh(user)
    return user


@router.delete("/{user_id}", status_code=status.HTTP_204_NO_CONTENT)
def delete_user(user_id: UUID, db: Session = Depends(get_db)):
    user = db.query(User).filter(User.id == user_id, User.deleted_at.is_(None)).first()
    if not user:
        raise HTTPException(status_code=404, detail="사용자를 찾을 수 없습니다.")

    user.deleted_at = datetime.utcnow()
    db.commit()
