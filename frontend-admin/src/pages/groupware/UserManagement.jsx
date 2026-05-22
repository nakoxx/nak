import { useState, useEffect, useCallback } from 'react'
import {
  Table, Button, Input, Select, Tag, Space, Tooltip, Popconfirm,
  Modal, Form, Switch, Badge, Typography, Row, Col, Card, message,
} from 'antd'
import {
  PlusOutlined, SearchOutlined, EditOutlined, DeleteOutlined,
  ReloadOutlined, SafetyCertificateOutlined, LockOutlined,
} from '@ant-design/icons'
import dayjs from 'dayjs'
import { api } from '../../lib/api'

const { Text } = Typography

// ── 상수 ──────────────────────────────────────────────────────
const ROLE_OPTIONS = [
  { label: '전체', value: '' },
  { label: '관리자', value: 'admin' },
  { label: '매니저', value: 'manager' },
  { label: '일반 사용자', value: 'user' },
  { label: '뷰어', value: 'viewer' },
]

const ROLE_META = {
  admin:   { color: 'red',    label: '관리자' },
  manager: { color: 'orange', label: '매니저' },
  user:    { color: 'blue',   label: '일반 사용자' },
  viewer:  { color: 'default', label: '뷰어' },
}

// ── 헬퍼 ──────────────────────────────────────────────────────
function formatDate(iso) {
  if (!iso) return '-'
  return dayjs(iso).format('YYYY-MM-DD HH:mm')
}

function shortId(uuid) {
  return uuid?.slice(0, 8).toUpperCase() ?? '-'
}

// ── 사용자 추가/수정 모달 ──────────────────────────────────────
function UserFormModal({ open, editTarget, onClose, onSaved }) {
  const [form] = Form.useForm()
  const [loading, setLoading] = useState(false)
  const isEdit = !!editTarget

  useEffect(() => {
    if (open) {
      form.setFieldsValue(
        isEdit
          ? { name: editTarget.name, role: editTarget.role, dept: editTarget.dept, is_active: editTarget.is_active }
          : { role: 'user', is_active: true }
      )
    } else {
      form.resetFields()
    }
  }, [open, editTarget, isEdit, form])

  const handleSubmit = async (values) => {
    setLoading(true)
    try {
      if (isEdit) {
        const { data } = await api.patch(`/admin/users/${editTarget.id}`, values)
        onSaved(data)
      } else {
        const { data } = await api.post('/admin/users', values)
        onSaved(data)
      }
    } catch (e) {
      message.error(e.response?.data?.detail ?? '저장에 실패했습니다.')
    } finally {
      setLoading(false)
    }
  }

  return (
    <Modal
      title={isEdit ? '사용자 수정' : '사용자 추가'}
      open={open}
      onCancel={onClose}
      onOk={() => form.submit()}
      okText={isEdit ? '저장' : '추가'}
      cancelText="취소"
      confirmLoading={loading}
      destroyOnClose
    >
      <Form form={form} layout="vertical" onFinish={handleSubmit} style={{ marginTop: 16 }}>
        <Form.Item name="name" label="이름" rules={[{ required: true, message: '이름을 입력하세요.' }]}>
          <Input placeholder="홍길동" />
        </Form.Item>

        {!isEdit && (
          <>
            <Form.Item name="email" label="이메일" rules={[{ required: true, type: 'email', message: '올바른 이메일을 입력하세요.' }]}>
              <Input placeholder="user@example.com" />
            </Form.Item>
            <Form.Item name="password" label="초기 비밀번호" rules={[{ required: true, min: 8, message: '8자 이상 입력하세요.' }]}>
              <Input.Password placeholder="8자 이상" />
            </Form.Item>
          </>
        )}

        <Row gutter={12}>
          <Col span={12}>
            <Form.Item name="role" label="역할" rules={[{ required: true }]}>
              <Select options={ROLE_OPTIONS.filter(o => o.value)} />
            </Form.Item>
          </Col>
          <Col span={12}>
            <Form.Item name="dept" label="부서">
              <Input placeholder="개발팀" />
            </Form.Item>
          </Col>
        </Row>

        <Form.Item name="is_active" label="계정 활성화" valuePropName="checked">
          <Switch checkedChildren="활성" unCheckedChildren="비활성" />
        </Form.Item>
      </Form>
    </Modal>
  )
}

// ── 메인 페이지 ───────────────────────────────────────────────
export default function UserManagement() {
  const [data, setData]         = useState([])
  const [loading, setLoading]   = useState(false)
  const [search, setSearch]     = useState('')
  const [roleFilter, setRole]   = useState('')
  const [pagination, setPagination] = useState({ current: 1, pageSize: 20, total: 0 })
  const [modalOpen, setModalOpen]   = useState(false)
  const [editTarget, setEditTarget] = useState(null)

  const fetchUsers = useCallback(async (page, size) => {
    setLoading(true)
    try {
      const params = {
        page: page ?? pagination.current,
        size: size ?? pagination.pageSize,
      }
      if (search)     params.search = search
      if (roleFilter) params.role   = roleFilter
      const { data: res } = await api.get('/admin/users', { params })
      setData(res.items)
      setPagination(p => ({ ...p, current: res.page, pageSize: res.size, total: res.total }))
    } catch (e) {
      message.error(e.response?.data?.detail ?? '사용자 목록을 불러오지 못했습니다.')
    } finally {
      setLoading(false)
    }
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [search, roleFilter])

  useEffect(() => { fetchUsers(1) }, [search, roleFilter])

  const openAdd  = () => { setEditTarget(null); setModalOpen(true) }
  const openEdit = (record) => { setEditTarget(record); setModalOpen(true) }
  const closeModal = () => setModalOpen(false)

  const handleSaved = (savedUser) => {
    setModalOpen(false)
    fetchUsers()
  }

  const handleDelete = async (id) => {
    try {
      await api.delete(`/admin/users/${id}`)
      message.success('삭제되었습니다.')
      fetchUsers()
    } catch (e) {
      message.error(e.response?.data?.detail ?? '삭제에 실패했습니다.')
    }
  }

  const columns = [
    {
      title: 'ID',
      dataIndex: 'id',
      width: 100,
      render: (id) => (
        <Tooltip title={id}>
          <Text code style={{ fontSize: 12 }}>{shortId(id)}</Text>
        </Tooltip>
      ),
    },
    {
      title: '이름',
      dataIndex: 'name',
      width: 110,
      render: (name) => <Text strong>{name}</Text>,
    },
    {
      title: '이메일',
      dataIndex: 'email',
      ellipsis: true,
    },
    {
      title: '역할',
      dataIndex: 'role',
      width: 110,
      render: (role) => {
        const m = ROLE_META[role] ?? { color: 'default', label: role }
        return <Tag color={m.color}>{m.label}</Tag>
      },
    },
    {
      title: '부서',
      dataIndex: 'dept',
      width: 120,
      render: (dept) => dept ?? <Text type="secondary">-</Text>,
    },
    {
      title: '상태',
      dataIndex: 'is_active',
      width: 80,
      align: 'center',
      render: (active) => (
        <Badge
          status={active ? 'success' : 'default'}
          text={<Text style={{ fontSize: 12 }}>{active ? '활성' : '비활성'}</Text>}
        />
      ),
    },
    {
      title: 'OTP',
      dataIndex: 'otp_enabled',
      width: 70,
      align: 'center',
      render: (enabled) =>
        enabled
          ? <Tooltip title="OTP 사용 중"><SafetyCertificateOutlined style={{ color: '#009688', fontSize: 16 }} /></Tooltip>
          : <Tooltip title="OTP 미사용"><LockOutlined style={{ color: '#d9d9d9', fontSize: 16 }} /></Tooltip>,
    },
    {
      title: '마지막 로그인',
      dataIndex: 'last_login_at',
      width: 145,
      render: formatDate,
    },
    {
      title: '생성일',
      dataIndex: 'created_at',
      width: 130,
      render: (v) => dayjs(v).format('YYYY-MM-DD'),
    },
    {
      title: '작업',
      key: 'actions',
      width: 90,
      align: 'center',
      fixed: 'right',
      render: (_, record) => (
        <Space size={4}>
          <Tooltip title="수정">
            <Button
              type="text"
              size="small"
              icon={<EditOutlined />}
              onClick={() => openEdit(record)}
            />
          </Tooltip>
          <Tooltip title="삭제">
            <Popconfirm
              title="사용자 삭제"
              description={`"${record.name}"을(를) 삭제하시겠습니까?`}
              okText="삭제"
              cancelText="취소"
              okButtonProps={{ danger: true }}
              onConfirm={() => handleDelete(record.id)}
            >
              <Button type="text" size="small" danger icon={<DeleteOutlined />} />
            </Popconfirm>
          </Tooltip>
        </Space>
      ),
    },
  ]

  return (
    <>
      <Card
        styles={{ body: { padding: '16px 20px' } }}
        style={{ marginBottom: 16 }}
      >
        <Row gutter={12} align="middle">
          <Col flex="1">
            <Input
              prefix={<SearchOutlined style={{ color: '#bbb' }} />}
              placeholder="이름 · 이메일 · 부서 검색"
              value={search}
              onChange={e => setSearch(e.target.value)}
              allowClear
              style={{ maxWidth: 280 }}
            />
          </Col>
          <Col>
            <Select
              value={roleFilter}
              onChange={setRole}
              options={ROLE_OPTIONS}
              style={{ width: 140 }}
              placeholder="역할 필터"
            />
          </Col>
          <Col>
            <Button icon={<ReloadOutlined />} onClick={() => fetchUsers()}>새로고침</Button>
          </Col>
          <Col>
            <Button type="primary" icon={<PlusOutlined />} onClick={openAdd}>사용자 추가</Button>
          </Col>
        </Row>
      </Card>

      <Card styles={{ body: { padding: 0 } }}>
        <Table
          rowKey="id"
          columns={columns}
          dataSource={data}
          loading={loading}
          scroll={{ x: 1000 }}
          pagination={{
            current: pagination.current,
            pageSize: pagination.pageSize,
            total: pagination.total,
            showSizeChanger: true,
            showTotal: (total) => `총 ${total}명`,
            onChange: (page, size) => fetchUsers(page, size),
          }}
          size="middle"
        />
      </Card>

      <UserFormModal
        open={modalOpen}
        editTarget={editTarget}
        onClose={closeModal}
        onSaved={handleSaved}
      />
    </>
  )
}
