import os
from contextlib import asynccontextmanager
from dotenv import load_dotenv
from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware

from database import check_db_connection
from routers import auth
from routers.admin import users as admin_users

load_dotenv()


@asynccontextmanager
async def lifespan(app: FastAPI):
    check_db_connection()
    print("✅ DB 연결 확인 완료")
    yield


app = FastAPI(lifespan=lifespan)
app.include_router(auth.router)
app.include_router(admin_users.router)

origins = os.getenv("ALLOWED_ORIGINS", "http://localhost:3000,http://localhost:3001").split(",")

app.add_middleware(
    CORSMiddleware,
    allow_origins=origins,
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)


@app.get("/")
def read_root():
    return {"message": "NAK API 서버 정상 작동 중"}
