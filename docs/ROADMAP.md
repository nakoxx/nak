# NAK 개발 로드맵

## 아키텍처 개요

```
frontend-admin/  (웹, :3000)  ──┐
frontend-shop/   (웹, :3001)  ──┼── FastAPI (:8000) ── PostgreSQL
frontend-app/    (앱, Expo)   ──┘
```

관리자가 어드민에서 상품·회원을 관리하면 동일 DB를 통해 쇼핑몰(웹/앱)에 즉시 반영된다.

---

## 개발 순서 한눈에 보기

> **Admin 먼저 → Shop 웹 → App** 순서가 기본 흐름이다.
> Admin에서 상품을 등록해야 Shop과 App이 그 데이터를 보여줄 수 있기 때문이다.

```
Phase 0  인프라           DB 연동 · 인증 · RBAC
   │
Phase 1  Admin 코어       사용자 관리 · OTP · 권한 제어
   │
Phase 2  Admin 상품 관리  카테고리 · 상품 · 이미지 업로드
   │
Phase 3  Shop 웹          상품 탐색 · 장바구니 · 회원
   │
Phase 4  주문 · 결제      Admin 주문 관리 + Shop 결제 플로우 동시
   │
Phase 5  App              Shop 웹과 동일 기능을 모바일로 (인증 · 상품 · 주문)
   │
Phase 6  Admin 그룹웨어   공지 · 전자결재 · 근태 · 캘린더
   │
Phase 7  Admin 통계 · 정산
   │
Phase 8  운영 안정화      Docker · CI/CD · 모니터링
```

---

## 단계별 체크리스트

---

### ✅ Phase 0 — 인프라 기반

> DB를 실제로 연결하고, 인증을 실서비스 수준으로 끌어올린다.

- [x] **0-1. PostgreSQL 연동**
  - [x] `docker-compose.yml` — PostgreSQL 컨테이너
  - [x] `001_create_cs_users.sql` 마이그레이션
  - [x] `.env` 환경변수 관리 (`DATABASE_URL`, `SECRET_KEY`)
  - [x] FastAPI lifespan에서 DB 커넥션 체크
- [x] **0-2. 실인증**
  - [x] `passlib[bcrypt]` 비밀번호 해시
  - [x] `cs_users` 테이블 실조회 (FAKE_USERS 제거)
  - [x] 계정 잠금 (`failed_login_count`, `locked_until`)
  - [x] Access Token 15분 + Refresh Token 7일 (HttpOnly 쿠키)
  - [x] 프론트 axios interceptor — 401 시 자동 토큰 갱신
- [x] **0-3. RBAC**
  - [x] `get_current_user` + `require_role(*roles)` FastAPI dependency
  - [x] 라우터별 권한 적용 (`admin`, `manager`)
- [ ] **0-4. 개발 편의** ← 나중에
  - [ ] Alembic 마이그레이션 버전 관리

---

### 🔄 Phase 1 — Admin: 사용자·권한 관리

> 어드민의 핵심인 사용자 CRUD와 권한 제어를 완성한다.

- [x] **1-1. 사용자 관리 API 연동**
  - [x] `GET /admin/users` — 목록, 검색, 역할 필터, 페이지네이션
  - [x] `POST /admin/users` — 사용자 생성 (bcrypt)
  - [x] `PATCH /admin/users/:id` — 정보 수정
  - [x] `DELETE /admin/users/:id` — 소프트 삭제
  - [x] 프론트 UserManagement 페이지 실API 연동
- [ ] **1-2. OTP (2차 인증)**
  - [ ] TOTP 등록 플로우 (QR 코드 발급 → 검증 → 활성화)
  - [ ] 로그인 시 OTP 코드 입력 단계
  - [ ] 백업 코드 발급 및 사용
- [ ] **1-3. 프론트 권한 제어**
  - [ ] 로그인한 유저 role에 따라 사이드바 메뉴 노출 제어
  - [ ] 버튼/액션 단위 권한 체크

---

### ⬜ Phase 2 — Admin: 상품·카테고리 관리

> 관리자가 쇼핑몰에 노출될 상품과 카테고리를 등록·관리한다.
> **Shop UI와 App이 상품 데이터를 쓰려면 이 단계가 먼저 완성되어야 한다.**

- [ ] **2-1. 스키마 설계 및 마이그레이션**
  - [ ] `categories` (계층형, `parent_id` 셀프 참조)
  - [ ] `products` (이름, 가격, 재고, 상태, 카테고리 FK)
  - [ ] `product_images` (대표/추가 이미지, 순서)
  - [ ] `product_options` (색상·사이즈 등 옵션 조합)
- [ ] **2-2. 파일 업로드**
  - [ ] `POST /uploads` — 이미지 업로드 API
  - [ ] 로컬 스토리지 저장 (추후 S3 교체 고려한 추상 레이어)
- [ ] **2-3. Admin 상품 관리 페이지**
  - [ ] `/shop/products` — 상품 목록 (검색·카테고리·상태 필터)
  - [ ] 상품 등록·수정 폼 (이미지 업로드, 옵션 설정)
  - [ ] 상품 일괄 상태 변경 (판매중 / 품절 / 숨김)
  - [ ] 카테고리 관리 (트리 CRUD)

---

### ⬜ Phase 3 — Shop 웹 프론트

> 고객이 사용하는 쇼핑몰 웹 프론트엔드를 완성한다.

- [ ] **3-1. 인증·회원**
  - [ ] 쇼핑몰 회원 테이블 `shop_members` 설계 (내부 직원 `cs_users`와 분리)
  - [ ] 회원가입 / 로그인 페이지
  - [ ] 소셜 로그인 (카카오, 네이버) 고려
- [ ] **3-2. 상품 탐색**
  - [ ] 메인 페이지 (배너, 추천 상품, 카테고리)
  - [ ] 상품 목록 (카테고리별, 검색, 정렬, 필터)
  - [ ] 상품 상세 (이미지 갤러리, 옵션 선택)
- [ ] **3-3. 장바구니**
  - [ ] 장바구니 담기 / 수량 변경 / 삭제
  - [ ] 비회원 장바구니 (localStorage)
- [ ] **3-4. 마이페이지**
  - [ ] 주문 내역, 배송 조회
  - [ ] 회원정보 수정, 찜 목록

---

### ⬜ Phase 4 — 주문·결제

> Shop(웹/앱) 결제 플로우와 Admin 주문 관리를 동시에 구축한다.

- [ ] **4-1. 스키마 설계**
  - [ ] `orders` (주문자, 상태, 총액, 배송지)
  - [ ] `order_items` (상품·옵션·수량·단가 스냅샷)
  - [ ] `payments` (PG사 응답, 결제 수단, 상태)
  - [ ] `deliveries` (택배사, 송장번호, 배송 상태)
- [ ] **4-2. Shop 결제 플로우**
  - [ ] PG사 선택 (토스페이먼츠 권장)
  - [ ] 결제 요청 → 승인 → 웹훅 처리
  - [ ] 결제 취소 / 부분취소
- [ ] **4-3. Admin 주문 관리 페이지**
  - [ ] `/shop/orders` — 주문 목록 (상태별 탭, 검색)
  - [ ] 주문 상세 (상품·결제·배송 통합 뷰)
  - [ ] 송장번호 입력 → 배송 상태 업데이트
  - [ ] 주문 취소 / 환불 처리

---

### ⬜ Phase 5 — 모바일 앱 (React Native + Expo)

> Shop 웹(Phase 3·4)이 완성된 후, 동일 기능을 앱으로 이식한다.
> 백엔드 API는 그대로 공유하므로 UI 레이어만 새로 작성한다.

- [x] **5-1. 환경 세팅**
  - [x] `frontend-app/` Expo 프로젝트 생성
  - [x] React Navigation v7 탭 + 스택 구조
  - [x] Zustand 인증 스토어 + AsyncStorage 토큰 저장
  - [x] Axios 인스턴스 + 401 자동 갱신 인터셉터
  - [x] 로그인 화면 (이메일) + 탭 네비게이션 (홈·검색·장바구니·마이페이지)
- [ ] **5-2. 인증 (앱 전용)**
  - [ ] 스플래시 → 온보딩 화면
  - [ ] 카카오 소셜 로그인 (`expo-auth-session`)
  - [ ] 애플 로그인 (`expo-apple-authentication`, iOS 필수)
  - [ ] 생체 인증 (`expo-local-authentication`)
- [ ] **5-3. 상품 탐색**
  - [ ] 홈 탭 (배너, 추천·베스트 상품)
  - [ ] 검색 탭 (최근 검색어, 결과 목록)
  - [ ] 상품 목록 FlatList (무한 스크롤)
  - [ ] 상품 상세 + 옵션 Bottom Sheet
- [ ] **5-4. 장바구니·주문**
  - [ ] 장바구니 (AsyncStorage 오프라인 persist)
  - [ ] 주문서 작성 + 주소 검색
  - [ ] 결제 (웹뷰 방식)
  - [ ] 주문 완료 화면
- [ ] **5-5. 마이페이지**
  - [ ] 주문 내역 + 배송 조회 타임라인
  - [ ] 찜 목록, 회원정보 수정
- [ ] **5-6. 푸시 알림**
  - [ ] Firebase FCM 설정
  - [ ] `device_tokens` 테이블 + 기기 토큰 등록/삭제 API
  - [ ] 주문 상태 변경 알림 발송
- [ ] **5-7. 스토어 배포**
  - [ ] EAS Build 설정 (`eas.json`)
  - [ ] App Store Connect (iOS) 등록
  - [ ] Google Play Console (Android) 등록
  - [ ] EAS Submit 자동화

---

### ⬜ Phase 6 — Admin: 그룹웨어

> 내부 직원용 업무 도구를 완성한다.

- [ ] **6-1. 공지사항·게시판**
  - [ ] `boards`, `posts`, `comments` 테이블
  - [ ] `/groupware/notice` — 공지사항 (관리자만 작성)
  - [ ] `/groupware/board` — 자유게시판 (댓글, 첨부파일)
- [ ] **6-2. 전자결재**
  - [ ] `approval_templates`, `approval_requests`, `approval_steps` 테이블
  - [ ] 결재선 설정 (기안 → 팀장 → 임원)
  - [ ] 결재 요청·승인·반려 플로우
- [ ] **6-3. 근태 관리**
  - [ ] `attendance_records` 테이블
  - [ ] 출·퇴근 기록, 월별 집계
  - [ ] `/groupware/attendance` — 개인·팀 근태 현황
- [ ] **6-4. 캘린더·조직도**
  - [ ] `events` 테이블 + FullCalendar 연동
  - [ ] `cs_users.dept` 기반 조직도 트리

---

### ⬜ Phase 7 — Admin: 통계·정산·설정

- [ ] **7-1. 통계·분석**
  - [ ] 매출 추이, 인기 상품, 신규 회원 대시보드
  - [ ] 날짜 범위 선택, CSV 내보내기
- [ ] **7-2. 정산 관리**
  - [ ] 기간별 정산 내역, PG사 대사
  - [ ] 정산 보고서 PDF/Excel 출력
- [ ] **7-3. 시스템 설정**
  - [ ] 쇼핑몰 기본 정보, 배송비 정책, 약관 관리
  - [ ] `audit_logs` 테이블 — 어드민 행위 이력
  - [ ] 알림 설정 (이메일, 슬랙 웹훅)

---

### ⬜ Phase 8 — 운영 안정화

- [ ] Backend `Dockerfile` 작성 + `docker-compose` api 서비스 연결
- [ ] Nginx 리버스 프록시 (도메인 분리: `admin.nak.com` / `shop.nak.com`)
- [ ] HTTPS 인증서 (Let's Encrypt)
- [ ] GitHub Actions CI/CD 파이프라인
- [ ] Sentry 에러 모니터링 (프론트 + 백엔드 + 앱)
- [ ] PostgreSQL pg_dump 자동 백업 크론
- [ ] 부하 테스트 및 쿼리 최적화

---

## 기술 스택

| 레이어 | 기술 |
|--------|------|
| Admin UI | React + Vite + Ant Design |
| Shop UI | React + Vite + Tailwind CSS v4 + shadcn/ui |
| Mobile App | React Native + Expo + NativeWind |
| API | FastAPI + SQLAlchemy |
| 인증 | JWT (Access + Refresh) + TOTP OTP + 소셜 (카카오·애플) |
| DB | PostgreSQL (공유) |
| 파일 스토리지 | 로컬 → S3 (단계적 전환) |
| 결제 | 토스페이먼츠 |
| 푸시 알림 | Firebase FCM |
| 앱 빌드·배포 | EAS Build + EAS Submit |
| 웹 배포 | Docker + Nginx + GitHub Actions |
| 모니터링 | Sentry |
