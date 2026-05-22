import os
from datetime import datetime, timedelta, timezone

from fastapi import APIRouter, Depends, HTTPException, status, Response, Cookie
from passlib.context import CryptContext
from pydantic import BaseModel
import jwt
from sqlalchemy.orm import Session

from database import get_db
from models.user import User

router = APIRouter(prefix="/auth", tags=["auth"])

SECRET_KEY = os.getenv("SECRET_KEY", "dev-secret-key-change-in-production")
ALGORITHM = "HS256"
ACCESS_EXPIRE  = int(os.getenv("ACCESS_TOKEN_EXPIRE_MINUTES", 15))
REFRESH_EXPIRE = int(os.getenv("REFRESH_TOKEN_EXPIRE_DAYS", 7))
MAX_FAILED     = 5        # 연속 실패 허용 횟수
LOCK_MINUTES   = 15       # 잠금 지속 시간

pwd_context = CryptContext(schemes=["bcrypt"], deprecated="auto")


# ── 토큰 생성 ────────────────────────────────────────────────
def _make_token(data: dict, expires_delta: timedelta) -> str:
    payload = {**data, "exp": datetime.now(timezone.utc) + expires_delta}
    return jwt.encode(payload, SECRET_KEY, algorithm=ALGORITHM)


def create_access_token(user: User) -> str:
    return _make_token(
        {"sub": str(user.id), "email": user.email, "role": user.role.value, "type": "access"},
        timedelta(minutes=ACCESS_EXPIRE),
    )


def create_refresh_token(user: User) -> str:
    return _make_token(
        {"sub": str(user.id), "type": "refresh"},
        timedelta(days=REFRESH_EXPIRE),
    )


# ── 스키마 ───────────────────────────────────────────────────
class LoginRequest(BaseModel):
    email:    str
    password: str


class LoginResponse(BaseModel):
    access_token: str
    token_type:   str
    name:         str
    role:         str


class RefreshResponse(BaseModel):
    access_token: str
    token_type:   str


# ── 엔드포인트 ───────────────────────────────────────────────
@router.post("/login", response_model=LoginResponse)
def login(body: LoginRequest, response: Response, db: Session = Depends(get_db)):
    user: User | None = db.query(User).filter(
        User.email == body.email,
        User.deleted_at.is_(None),
    ).first()

    # 존재하지 않는 이메일 — 동일한 메시지로 계정 존재 여부 노출 방지
    if not user:
        raise HTTPException(status.HTTP_401_UNAUTHORIZED, "이메일 또는 비밀번호가 올바르지 않습니다.")

    # 계정 잠금 확인
    if user.locked_until and user.locked_until > datetime.now(timezone.utc):
        remaining = int((user.locked_until - datetime.now(timezone.utc)).total_seconds() / 60) + 1
        raise HTTPException(status.HTTP_403_FORBIDDEN, f"계정이 잠겼습니다. {remaining}분 후 다시 시도하세요.")

    # 비활성 계정
    if not user.is_active:
        raise HTTPException(status.HTTP_403_FORBIDDEN, "비활성화된 계정입니다. 관리자에게 문의하세요.")

    # 비밀번호 검증
    if not pwd_context.verify(body.password, user.password_hash):
        user.failed_login_count += 1
        if user.failed_login_count >= MAX_FAILED:
            user.locked_until = datetime.now(timezone.utc) + timedelta(minutes=LOCK_MINUTES)
            user.failed_login_count = 0
        db.commit()
        raise HTTPException(status.HTTP_401_UNAUTHORIZED, "이메일 또는 비밀번호가 올바르지 않습니다.")

    # 로그인 성공 — 카운터 초기화 및 이력 기록
    user.failed_login_count = 0
    user.locked_until = None
    user.last_login_at = datetime.now(timezone.utc)
    db.commit()

    # Refresh Token → HttpOnly 쿠키
    refresh_token = create_refresh_token(user)
    response.set_cookie(
        key="refresh_token",
        value=refresh_token,
        httponly=True,
        secure=False,       # 운영: True (HTTPS)
        samesite="lax",
        max_age=REFRESH_EXPIRE * 86400,
        path="/auth/refresh",
    )

    return LoginResponse(
        access_token=create_access_token(user),
        token_type="bearer",
        name=user.name,
        role=user.role.value,
    )


@router.post("/refresh", response_model=RefreshResponse)
def refresh(refresh_token: str = Cookie(None), db: Session = Depends(get_db)):
    if not refresh_token:
        raise HTTPException(status.HTTP_401_UNAUTHORIZED, "Refresh token이 없습니다.")

    try:
        payload = jwt.decode(refresh_token, SECRET_KEY, algorithms=[ALGORITHM])
    except jwt.ExpiredSignatureError:
        raise HTTPException(status.HTTP_401_UNAUTHORIZED, "Refresh token이 만료되었습니다.")
    except jwt.InvalidTokenError:
        raise HTTPException(status.HTTP_401_UNAUTHORIZED, "유효하지 않은 token입니다.")

    if payload.get("type") != "refresh":
        raise HTTPException(status.HTTP_401_UNAUTHORIZED, "유효하지 않은 token 타입입니다.")

    user = db.query(User).filter(
        User.id == payload["sub"],
        User.deleted_at.is_(None),
        User.is_active.is_(True),
    ).first()

    if not user:
        raise HTTPException(status.HTTP_401_UNAUTHORIZED, "사용자를 찾을 수 없습니다.")

    return RefreshResponse(access_token=create_access_token(user), token_type="bearer")


@router.post("/logout")
def logout(response: Response):
    response.delete_cookie("refresh_token", path="/auth/refresh")
    return {"message": "로그아웃 되었습니다."}
