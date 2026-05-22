# NAK

관리자 어드민(Admin UI)과 쇼핑몰 프론트(Shop UI)가 단일 PostgreSQL DB를 공유하는 통합 플랫폼.

## 프로젝트 구조

```
nak/
├── backend/                 # FastAPI + SQLAlchemy
│   ├── routers/
│   │   ├── auth.py          # /auth/...        공용 인증
│   │   ├── admin/           # /admin/...       어드민 전용
│   │   └── shop/            # /shop/...        쇼핑몰 (추후)
│   ├── models/              # SQLAlchemy ORM 모델
│   ├── migrations/          # SQL 마이그레이션 파일
│   ├── database.py          # DB 연결 설정
│   └── main.py
├── frontend-admin/          # React 어드민 UI  — port 3000
├── frontend-shop/           # React 쇼핑몰 UI  — port 3001
├── docs/
│   └── ROADMAP.md
├── .env.example
└── package.json
```

## 시작하기

**환경변수 설정**

```bash
cp .env.example .env
# .env 파일을 열어 DATABASE_URL, SECRET_KEY 등 값 입력
```

**의존성 설치**

```bash
# 프론트엔드 (루트에서)
npm run install:all

# 백엔드
pip install -r backend/requirements.txt
```

**DB 실행 (Docker)**

PostgreSQL은 Docker로만 실행한다. 백엔드는 로컬 Python 환경에서 직접 실행.

```bash
# DB만 올리기 (api 서비스는 Dockerfile 없으므로 제외)
docker-compose up -d db

# 상태 확인
docker-compose ps

# DB 종료
docker-compose down
```

> `docker-compose up` (전체) 시 api 서비스 빌드 오류가 발생한다. `docker-compose up -d db` 로 DB만 기동할 것.

**개발 서버 실행**

```bash
# 어드민 + 쇼핑몰 동시 실행
npm run dev

# 개별 실행
npm run dev:admin   # http://localhost:3000
npm run dev:shop    # http://localhost:3001
npm run dev:api     # http://localhost:8000
npm run dev:app     # Expo 개발 서버 (모바일 앱)
```

**모바일 앱 실행**

```bash
npm run dev:app
```

터미널에 QR 코드가 뜨면 **Expo Go** 앱(App Store / Play Store 무료)으로 스캔 → 실기기에서 바로 확인.

시뮬레이터로 보려면:
```bash
# iOS 시뮬레이터 (Xcode 필요)
npm --prefix frontend-app run ios

# Android 에뮬레이터 (Android Studio 필요)
npm --prefix frontend-app run android
```

## API prefix 규칙

| prefix | 대상 | 예시 |
|--------|------|------|
| `/auth` | 공용 인증 | `POST /auth/login` |
| `/admin` | 어드민 전용 | `GET /admin/users` |
| `/shop` | 쇼핑몰 | `GET /shop/products` |

## 기술 스택

| 레이어 | 기술 |
|--------|------|
| Admin UI | React + Vite + Ant Design |
| Shop UI | React + Vite |
| API | FastAPI + SQLAlchemy |
| DB | PostgreSQL |
| 인증 | JWT + TOTP OTP |
