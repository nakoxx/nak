from datetime import datetime, timedelta
from fastapi import APIRouter, HTTPException, status
from pydantic import BaseModel
import jwt

router = APIRouter(prefix="/auth", tags=["auth"])

SECRET_KEY = "change-this-secret-in-production"
ALGORITHM = "HS256"
ACCESS_TOKEN_EXPIRE_MINUTES = 60 * 8  # 8시간

# TODO: DB 연동 시 이 부분을 실제 사용자 조회 로직으로 교체
# 예: user = db.query(User).filter(User.username == username).first()
FAKE_USERS = {
    "admin": {
        "username": "admin",
        "password": "admin1234",  # TODO: bcrypt 해시로 교체 (pwd_context.verify)
        "name": "관리자",
        "role": "admin",
    }
}


class LoginRequest(BaseModel):
    username: str
    password: str


class LoginResponse(BaseModel):
    access_token: str
    token_type: str
    name: str
    role: str


def create_access_token(data: dict) -> str:
    payload = data.copy()
    payload["exp"] = datetime.utcnow() + timedelta(minutes=ACCESS_TOKEN_EXPIRE_MINUTES)
    return jwt.encode(payload, SECRET_KEY, algorithm=ALGORITHM)


@router.post("/login", response_model=LoginResponse)
def login(body: LoginRequest):
    # TODO: DB 연동 시 아래 FAKE_USERS 조회를 실제 DB 쿼리로 교체
    user = FAKE_USERS.get(body.username)

    if not user or user["password"] != body.password:
        # TODO: DB 연동 시 → pwd_context.verify(body.password, user.hashed_password)
        raise HTTPException(
            status_code=status.HTTP_401_UNAUTHORIZED,
            detail="아이디 또는 비밀번호가 올바르지 않습니다.",
        )

    token = create_access_token({"sub": user["username"], "role": user["role"]})

    return LoginResponse(
        access_token=token,
        token_type="bearer",
        name=user["name"],
        role=user["role"],
    )
