import { useState } from 'react'
import {
  Divider, Typography, Tag, Tabs, Card, Button, Input, Select, Badge,
  Space, Switch, Tooltip, Table, Form, Modal, Popconfirm, Row, Col,
} from 'antd'
import {
  PlusOutlined, EditOutlined, DeleteOutlined, SearchOutlined,
  SafetyCertificateOutlined, LockOutlined, ReloadOutlined,
} from '@ant-design/icons'
import cssRaw from '../../index.css?raw'

const { Text } = Typography

// ── @theme 토큰 파싱 ──────────────────────────────────────────
function parseThemeTokens(css) {
  const stripped = css.replace(/\/\*[\s\S]*?\*\//g, '')
  const themeIdx = stripped.indexOf('@theme')
  if (themeIdx === -1) return { colors: {}, typography: [] }

  let depth = 0, start = -1, end = -1
  for (let i = themeIdx; i < stripped.length; i++) {
    if (stripped[i] === '{') {
      if (!depth) start = i + 1
      depth++
    } else if (stripped[i] === '}') {
      if (!--depth) { end = i; break }
    }
  }

  const block = start > -1 ? stripped.slice(start, end) : ''
  const colorMap = {}, typoMap = {}
  const varRe = /--([a-zA-Z][\w-]*):\s*([^;\n]+)/g
  let m

  while ((m = varRe.exec(block)) !== null) {
    const [, name, rawVal] = m
    const value = rawVal.trim()

    const cm = name.match(/^color-([a-z]+)-(\w+)$/)
    if (cm) {
      const [, group, shade] = cm
      if (!colorMap[group]) colorMap[group] = []
      colorMap[group].push({ shade, hex: value, tw: `${group}-${shade}` })
      continue
    }
    const lh = name.match(/^text-([\w-]+)--line-height$/)
    if (lh) { const t = lh[1]; if (!typoMap[t]) typoMap[t] = { label: t, cls: `text-${t}` }; typoMap[t].lh = value; continue }
    const fw = name.match(/^text-([\w-]+)--font-weight$/)
    if (fw) { const t = fw[1]; if (!typoMap[t]) typoMap[t] = { label: t, cls: `text-${t}` }; typoMap[t].weight = value; continue }
    const sz = name.match(/^text-([\w-]+)$/)
    if (sz) { const t = sz[1]; if (!typoMap[t]) typoMap[t] = { label: t, cls: `text-${t}` }; typoMap[t].size = value }
  }

  return { colors: colorMap, typography: Object.values(typoMap).filter(t => t.size && t.lh && t.weight) }
}

const { colors, typography } = parseThemeTokens(cssRaw)

function isDark(hex) {
  const h = hex.replace('#', '')
  if (h.length < 6) return false
  const [r, g, b] = [parseInt(h.slice(0, 2), 16), parseInt(h.slice(2, 4), 16), parseInt(h.slice(4, 6), 16)]
  return (0.299 * r + 0.587 * g + 0.114 * b) / 255 < 0.5
}

// ── 공통 레이아웃 ─────────────────────────────────────────────
function Section({ title, children }) {
  return (
    <section style={{ marginBottom: 40 }}>
      <h2 className="text-subtitle1" style={{ color: '#1e293b', margin: '0 0 16px' }}>{title}</h2>
      {children}
    </section>
  )
}

function ComponentBlock({ title, description, children }) {
  return (
    <Card
      size="small"
      title={<Text strong>{title}</Text>}
      extra={description && <Text type="secondary" style={{ fontSize: 12 }}>{description}</Text>}
      style={{ marginBottom: 16 }}
    >
      {children}
    </Card>
  )
}

// ── 컬러 팔레트 ───────────────────────────────────────────────
function ColorPalette({ name, shades }) {
  return (
    <div style={{ marginBottom: 20 }}>
      <p className="text-body1" style={{ color: '#475569', marginBottom: 8, textTransform: 'capitalize' }}>{name}</p>
      <div style={{ display: 'flex', borderRadius: 10, overflow: 'hidden', boxShadow: '0 1px 3px rgba(0,0,0,0.08)' }}>
        {shades.map(({ shade, hex, tw }) => {
          const dark = isDark(hex)
          return (
            <div key={shade} title={`${hex.toUpperCase()}\nbg-${tw}`}
              style={{ flex: 1, height: 72, backgroundColor: hex, display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', gap: 2 }}>
              <span style={{ fontSize: 10, fontWeight: 700, color: dark ? 'rgba(255,255,255,0.9)' : 'rgba(0,0,0,0.6)' }}>{shade}</span>
              <span style={{ fontSize: 9, fontFamily: 'monospace', color: dark ? 'rgba(255,255,255,0.55)' : 'rgba(0,0,0,0.4)' }}>{hex.toUpperCase()}</span>
            </div>
          )
        })}
      </div>
      <div style={{ display: 'flex', marginTop: 4 }}>
        {shades.map(({ shade, tw }) => (
          <div key={shade} style={{ flex: 1, textAlign: 'center' }}>
            <span className="text-body4" style={{ color: '#94a3b8', fontFamily: 'monospace' }}>bg-{tw}</span>
          </div>
        ))}
      </div>
    </div>
  )
}

// ── 타이포그래피 행 ───────────────────────────────────────────
function TypographyRow({ label, cls, size, weight, lh }) {
  return (
    <div style={{ display: 'grid', gridTemplateColumns: '160px 1fr auto', alignItems: 'center', gap: 24, padding: '14px 20px', borderBottom: '1px solid #f1f5f9' }}>
      <div style={{ display: 'flex', flexDirection: 'column', gap: 4 }}>
        <code style={{ fontSize: 11, background: '#f1f5f9', color: '#003D2D', padding: '2px 7px', borderRadius: 4, fontFamily: 'monospace', width: 'fit-content' }}>{cls}</code>
        <span className="text-body4" style={{ color: '#94a3b8' }}>{size} / lh {lh} / w{weight}</span>
      </div>
      <span className={cls} style={{ color: '#1e293b' }}>가나다라마바사 / ABCDEFGabcdefg / 1234567890</span>
      <div style={{ display: 'flex', gap: 4, flexShrink: 0 }}>
        <Tag style={{ margin: 0, fontSize: 11 }}>{size}</Tag>
        <Tag color={weight === '700' ? 'blue' : 'default'} style={{ margin: 0, fontSize: 11 }}>
          {weight === '700' ? 'Bold' : 'Regular'}
        </Tag>
      </div>
    </div>
  )
}

// ── 컴포넌트 탭 ───────────────────────────────────────────────
const MOCK_TABLE_DATA = [
  { key: '1', name: '김관리', email: 'admin@example.com', role: 'admin',   dept: '경영지원팀', is_active: true,  otp_enabled: true },
  { key: '2', name: '이매니저', email: 'mgr@example.com', role: 'manager', dept: '개발팀',     is_active: true,  otp_enabled: false },
  { key: '3', name: '박사원', email: 'user@example.com', role: 'user',    dept: '영업팀',     is_active: false, otp_enabled: false },
]

const ROLE_META = {
  admin:   { color: 'red',     label: '관리자' },
  manager: { color: 'orange',  label: '매니저' },
  user:    { color: 'blue',    label: '일반 사용자' },
  viewer:  { color: 'default', label: '뷰어' },
}

function ComponentsTab() {
  const [modalOpen, setModalOpen] = useState(false)
  const [form] = Form.useForm()

  const tableColumns = [
    { title: '이름', dataIndex: 'name', render: v => <Text strong>{v}</Text> },
    { title: '이메일', dataIndex: 'email' },
    {
      title: '역할', dataIndex: 'role',
      render: role => { const m = ROLE_META[role]; return <Tag color={m.color}>{m.label}</Tag> },
    },
    { title: '부서', dataIndex: 'dept' },
    {
      title: '상태', dataIndex: 'is_active', align: 'center',
      render: v => <Badge status={v ? 'success' : 'default'} text={v ? '활성' : '비활성'} />,
    },
    {
      title: 'OTP', dataIndex: 'otp_enabled', align: 'center',
      render: v => v
        ? <Tooltip title="OTP 사용 중"><SafetyCertificateOutlined style={{ color: '#009688', fontSize: 16 }} /></Tooltip>
        : <Tooltip title="OTP 미사용"><LockOutlined style={{ color: '#d9d9d9', fontSize: 16 }} /></Tooltip>,
    },
    {
      title: '작업', key: 'actions', align: 'center',
      render: (_, r) => (
        <Space size={4}>
          <Tooltip title="수정"><Button type="text" size="small" icon={<EditOutlined />} /></Tooltip>
          <Popconfirm title="삭제 확인" description={`"${r.name}"을(를) 삭제하시겠습니까?`} okText="삭제" cancelText="취소" okButtonProps={{ danger: true }}>
            <Button type="text" size="small" danger icon={<DeleteOutlined />} />
          </Popconfirm>
        </Space>
      ),
    },
  ]

  return (
    <div>
      {/* Button */}
      <ComponentBlock title="Button" description="type · size · icon 조합">
        <Space wrap>
          <Button type="primary" icon={<PlusOutlined />}>사용자 추가</Button>
          <Button icon={<ReloadOutlined />}>새로고침</Button>
          <Button type="text" icon={<EditOutlined />}>수정</Button>
          <Button type="text" danger icon={<DeleteOutlined />}>삭제</Button>
          <Button type="primary" size="small">Small</Button>
          <Button disabled>비활성</Button>
        </Space>
      </ComponentBlock>

      {/* Input */}
      <ComponentBlock title="Input / Input.Password" description="검색, 텍스트, 비밀번호 입력">
        <Space direction="vertical" style={{ width: '100%' }} size={8}>
          <Input prefix={<SearchOutlined style={{ color: '#bbb' }} />} placeholder="이름 · 이메일 · 부서 검색" allowClear style={{ maxWidth: 300 }} />
          <Input placeholder="일반 텍스트 입력" style={{ maxWidth: 300 }} />
          <Input.Password placeholder="비밀번호 입력 (8자 이상)" style={{ maxWidth: 300 }} />
        </Space>
      </ComponentBlock>

      {/* Select */}
      <ComponentBlock title="Select" description="역할 필터, 폼 드롭다운">
        <Space wrap>
          <Select
            defaultValue=""
            style={{ width: 160 }}
            options={[
              { label: '전체', value: '' },
              { label: '관리자', value: 'admin' },
              { label: '매니저', value: 'manager' },
              { label: '일반 사용자', value: 'user' },
              { label: '뷰어', value: 'viewer' },
            ]}
          />
          <Select disabled defaultValue="user" style={{ width: 140 }}
            options={[{ label: '일반 사용자', value: 'user' }]} />
        </Space>
      </ComponentBlock>

      {/* Tag */}
      <ComponentBlock title="Tag" description="역할 표시 (color 매핑)">
        <Space wrap>
          {Object.entries(ROLE_META).map(([key, { color, label }]) => (
            <Tag key={key} color={color}>{label}</Tag>
          ))}
          <Tag>기본</Tag>
          <Tag color="green">성공</Tag>
          <Tag color="volcano">경고</Tag>
        </Space>
      </ComponentBlock>

      {/* Badge */}
      <ComponentBlock title="Badge" description="계정 상태 표시">
        <Space size={20}>
          <Badge status="success" text="활성" />
          <Badge status="default" text="비활성" />
          <Badge status="error" text="오류" />
          <Badge status="warning" text="주의" />
          <Badge status="processing" text="처리 중" />
        </Space>
      </ComponentBlock>

      {/* Switch */}
      <ComponentBlock title="Switch" description="계정 활성화 토글">
        <Space size={20}>
          <Switch defaultChecked checkedChildren="활성" unCheckedChildren="비활성" />
          <Switch checkedChildren="활성" unCheckedChildren="비활성" />
          <Switch disabled defaultChecked />
        </Space>
      </ComponentBlock>

      {/* Tooltip */}
      <ComponentBlock title="Tooltip" description="ID 전체값, 아이콘 설명 hover">
        <Space size={16}>
          <Tooltip title="550E8400-E29B-41D4-A716-446655440001">
            <Text code style={{ cursor: 'default' }}>550E8400</Text>
          </Tooltip>
          <Tooltip title="OTP 사용 중">
            <SafetyCertificateOutlined style={{ color: '#009688', fontSize: 18 }} />
          </Tooltip>
          <Tooltip title="OTP 미사용">
            <LockOutlined style={{ color: '#d9d9d9', fontSize: 18 }} />
          </Tooltip>
        </Space>
      </ComponentBlock>

      {/* Popconfirm */}
      <ComponentBlock title="Popconfirm" description="삭제 전 확인 팝업">
        <Popconfirm
          title="사용자 삭제"
          description='"홍길동"을(를) 삭제하시겠습니까?'
          okText="삭제"
          cancelText="취소"
          okButtonProps={{ danger: true }}
        >
          <Button danger icon={<DeleteOutlined />}>삭제 (클릭해서 팝업 확인)</Button>
        </Popconfirm>
      </ComponentBlock>

      {/* Modal + Form */}
      <ComponentBlock title="Modal + Form" description="사용자 추가/수정 모달">
        <Button type="primary" icon={<PlusOutlined />} onClick={() => setModalOpen(true)}>
          사용자 추가 모달 열기
        </Button>
        <Modal
          title="사용자 추가"
          open={modalOpen}
          onCancel={() => { setModalOpen(false); form.resetFields() }}
          onOk={() => form.submit()}
          okText="추가"
          cancelText="취소"
          destroyOnClose
        >
          <Form form={form} layout="vertical" onFinish={() => setModalOpen(false)} style={{ marginTop: 16 }}>
            <Form.Item name="name" label="이름" rules={[{ required: true, message: '이름을 입력하세요.' }]}>
              <Input placeholder="홍길동" />
            </Form.Item>
            <Form.Item name="email" label="이메일" rules={[{ required: true, type: 'email', message: '올바른 이메일을 입력하세요.' }]}>
              <Input placeholder="user@example.com" />
            </Form.Item>
            <Row gutter={12}>
              <Col span={12}>
                <Form.Item name="role" label="역할" initialValue="user">
                  <Select options={[
                    { label: '관리자', value: 'admin' }, { label: '매니저', value: 'manager' },
                    { label: '일반 사용자', value: 'user' }, { label: '뷰어', value: 'viewer' },
                  ]} />
                </Form.Item>
              </Col>
              <Col span={12}>
                <Form.Item name="dept" label="부서">
                  <Input placeholder="개발팀" />
                </Form.Item>
              </Col>
            </Row>
            <Form.Item name="is_active" label="계정 활성화" valuePropName="checked" initialValue={true}>
              <Switch checkedChildren="활성" unCheckedChildren="비활성" />
            </Form.Item>
          </Form>
        </Modal>
      </ComponentBlock>

      {/* Card */}
      <ComponentBlock title="Card" description="필터 영역, 테이블 영역 래퍼">
        <Space direction="vertical" style={{ width: '100%' }} size={8}>
          <Card size="small" styles={{ body: { padding: '12px 16px' } }}>
            <Text type="secondary">검색 필터 영역 (styles.body로 padding 조절)</Text>
          </Card>
          <Card styles={{ body: { padding: 0 } }}>
            <div style={{ padding: '12px 16px' }}>
              <Text type="secondary">테이블 래퍼 (body padding 0, 테이블 자체가 끝까지)</Text>
            </div>
          </Card>
        </Space>
      </ComponentBlock>

      {/* Table */}
      <ComponentBlock title="Table" description="사용자 목록 그리드 — 실제 컬럼 구성 그대로">
        <Table
          rowKey="key"
          columns={tableColumns}
          dataSource={MOCK_TABLE_DATA}
          size="middle"
          scroll={{ x: 700 }}
          pagination={{ pageSize: 5, showTotal: t => `총 ${t}명` }}
        />
      </ComponentBlock>

      {/* Space / Row / Col */}
      <ComponentBlock title="Space / Row / Col" description="버튼 그룹 간격, 폼 2열 레이아웃">
        <Space direction="vertical" style={{ width: '100%' }} size={12}>
          <div>
            <Text type="secondary" style={{ fontSize: 12, display: 'block', marginBottom: 6 }}>Space (수평 정렬)</Text>
            <Space>
              <Button>버튼 A</Button>
              <Button>버튼 B</Button>
              <Button>버튼 C</Button>
            </Space>
          </div>
          <div>
            <Text type="secondary" style={{ fontSize: 12, display: 'block', marginBottom: 6 }}>Row + Col (2열 폼)</Text>
            <Row gutter={12}>
              <Col span={12}><Input placeholder="왼쪽 컬럼 (span=12)" /></Col>
              <Col span={12}><Input placeholder="오른쪽 컬럼 (span=12)" /></Col>
            </Row>
          </div>
        </Space>
      </ComponentBlock>
    </div>
  )
}

// ── 메인 ─────────────────────────────────────────────────────
const PALETTE_ORDER = ['primary', 'text']

export default function DesignSystem() {
  const palettes = PALETTE_ORDER.filter(k => colors[k]).map(k => ({ name: k, shades: colors[k] }))

  const items = [
    {
      key: 'colors',
      label: 'Color Palette',
      children: (
        <div style={{ maxWidth: 1100, paddingTop: 24 }}>
          <Section title="Color Palette">
            {palettes.map(p => <ColorPalette key={p.name} {...p} />)}
          </Section>
        </div>
      ),
    },
    {
      key: 'typography',
      label: 'Typography',
      children: (
        <div style={{ maxWidth: 1100, paddingTop: 24 }}>
          <Section title="Typography">
            <div style={{ background: '#fff', border: '1px solid #e2e8f0', borderRadius: 10, overflow: 'hidden' }}>
              <div style={{ display: 'grid', gridTemplateColumns: '160px 1fr auto', gap: 24, padding: '10px 20px', background: '#f8fafc', borderBottom: '1px solid #e2e8f0' }}>
                {['Token', 'Preview', 'Properties'].map(h => (
                  <Text key={h} className="text-body3" style={{ color: '#64748b', textTransform: 'uppercase', letterSpacing: '0.05em' }}>{h}</Text>
                ))}
              </div>
              {typography.map(t => <TypographyRow key={t.label} {...t} />)}
            </div>
          </Section>
        </div>
      ),
    },
    {
      key: 'components',
      label: 'Components',
      children: (
        <div style={{ maxWidth: 900, paddingTop: 24 }}>
          <Section title="공용 컴포넌트">
            <ComponentsTab />
          </Section>
        </div>
      ),
    },
  ]

  return <Tabs items={items} />
}
