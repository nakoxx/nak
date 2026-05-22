-- ============================================================
-- cs_users 테이블 마이그레이션
-- ============================================================

-- 역할 ENUM (확장 시 ALTER TYPE ... ADD VALUE 사용)
CREATE TYPE user_role AS ENUM ('admin', 'manager', 'user', 'viewer');

CREATE TABLE cs_users (
    -- PK: UUID v4 (순차 노출 없이 보안 우수)
    id                      UUID PRIMARY KEY DEFAULT gen_random_uuid(),

    -- 기본 정보
    name                    VARCHAR(100)    NOT NULL,
    email                   VARCHAR(255)    NOT NULL,
    password_hash           VARCHAR(255)    NOT NULL,
    role                    user_role       NOT NULL DEFAULT 'user',
    dept                    VARCHAR(100),

    -- 계정 상태
    is_active               BOOLEAN         NOT NULL DEFAULT TRUE,

    -- OTP (값은 애플리케이션 레이어에서 암호화하여 저장)
    otp_enabled             BOOLEAN         NOT NULL DEFAULT FALSE,
    otp_secret_enc          TEXT,                       -- 활성화된 TOTP 시크릿 (암호화)
    otp_pending_secret_enc  TEXT,                       -- 등록 진행 중 임시 시크릿 (암호화)
    otp_backup_codes        JSONB,                      -- 해시된 백업 코드 배열 ["hash1","hash2",...]
    otp_enrolled_at         TIMESTAMPTZ,

    -- 로그인 이력 및 잠금
    last_login_at           TIMESTAMPTZ,
    failed_login_count      SMALLINT        NOT NULL DEFAULT 0,  -- 연속 실패 횟수 (locked_until 계산 기준)
    locked_until            TIMESTAMPTZ,

    -- 감사 타임스탬프
    created_at              TIMESTAMPTZ     NOT NULL DEFAULT NOW(),
    updated_at              TIMESTAMPTZ     NOT NULL DEFAULT NOW(),
    deleted_at              TIMESTAMPTZ                             -- NULL = 활성, NOT NULL = 소프트 삭제
);

-- ── 인덱스 ──────────────────────────────────────────────────
-- 이메일 유니크: 활성 사용자만 (소프트 삭제된 이메일은 재가입 허용)
CREATE UNIQUE INDEX uidx_cs_users_email_active
    ON cs_users (email)
    WHERE deleted_at IS NULL;

CREATE INDEX idx_cs_users_role
    ON cs_users (role)
    WHERE deleted_at IS NULL;

CREATE INDEX idx_cs_users_is_active
    ON cs_users (is_active)
    WHERE deleted_at IS NULL;

CREATE INDEX idx_cs_users_dept
    ON cs_users (dept)
    WHERE deleted_at IS NULL;

-- ── updated_at 자동 갱신 트리거 ─────────────────────────────
CREATE OR REPLACE FUNCTION fn_set_updated_at()
RETURNS TRIGGER LANGUAGE plpgsql AS $$
BEGIN
    NEW.updated_at = NOW();
    RETURN NEW;
END;
$$;

CREATE TRIGGER trg_cs_users_updated_at
    BEFORE UPDATE ON cs_users
    FOR EACH ROW EXECUTE FUNCTION fn_set_updated_at();

-- ── 초기 관리자 계정 (운영 환경에서는 별도 시딩 스크립트로 교체) ─
-- password_hash 값은 실제 bcrypt 해시로 교체 필요
-- INSERT INTO cs_users (name, email, password_hash, role)
-- VALUES ('관리자', 'admin@example.com', '$2b$12$...', 'admin');
