import { useState } from 'react'
import { Outlet, useLocation, useNavigate } from 'react-router-dom'
import { Layout, theme, Breadcrumb, Input, Badge, Avatar, Button, Space, Dropdown } from 'antd'
import { MenuFoldOutlined, MenuUnfoldOutlined, BellOutlined, SearchOutlined, LogoutOutlined } from '@ant-design/icons'
import Sidebar from '../components/Sidebar'
import { authApi } from '../lib/auth'

const { Header, Content } = Layout

const routeLabels = {
  '/design': ['디자인 시스템'],
  '/groupware': ['그룹웨어', '대시보드'],
  '/groupware/notice': ['그룹웨어', '공지사항'],
  '/groupware/board': ['그룹웨어', '게시판'],
  '/groupware/approval': ['그룹웨어', '전자결재'],
  '/groupware/attendance': ['그룹웨어', '근태관리'],
  '/groupware/calendar': ['그룹웨어', '캘린더'],
  '/groupware/org': ['그룹웨어', '조직도'],
  '/groupware/messenger': ['그룹웨어', '메신저'],
  '/groupware/users': ['그룹웨어', '사용자 관리'],
  '/shop': ['쇼핑몰 관리', '대시보드'],
  '/shop/products': ['쇼핑몰 관리', '상품관리'],
  '/shop/orders': ['쇼핑몰 관리', '주문관리'],
  '/shop/members': ['쇼핑몰 관리', '회원관리'],
  '/shop/settlement': ['쇼핑몰 관리', '정산관리'],
  '/shop/stats': ['쇼핑몰 관리', '통계/분석'],
  '/shop/settings': ['쇼핑몰 관리', '설정'],
}

export default function AdminLayout() {
  const [collapsed, setCollapsed] = useState(false)
  const location = useLocation()
  const navigate = useNavigate()
  const { token } = theme.useToken()
  const user = authApi.getUser()

  const handleLogout = () => {
    authApi.logout()
    navigate('/login', { replace: true })
  }

  const avatarMenu = {
    items: [
      { key: 'logout', icon: <LogoutOutlined />, label: '로그아웃', danger: true },
    ],
    onClick: ({ key }) => { if (key === 'logout') handleLogout() },
  }

  const crumbs = routeLabels[location.pathname] ?? ['관리자']
  const pageTitle = crumbs[crumbs.length - 1]
  const sidebarWidth = collapsed ? 64 : 220

  return (
    <Layout style={{ minHeight: '100vh' }}>
      <Sidebar collapsed={collapsed} onCollapse={setCollapsed} />

      <Layout style={{ marginLeft: sidebarWidth, transition: 'margin-left 0.2s' }}>
        {/* Header */}
        <Header style={{
          position: 'sticky',
          top: 0,
          zIndex: 10,
          padding: '0 20px',
          background: token.colorBgContainer,
          borderBottom: `1px solid ${token.colorBorderSecondary}`,
          display: 'flex',
          alignItems: 'center',
          gap: 12,
          height: 56,
        }}>
          <Button
            type="text"
            icon={collapsed ? <MenuUnfoldOutlined /> : <MenuFoldOutlined />}
            onClick={() => setCollapsed(v => !v)}
            style={{ fontSize: 16 }}
          />

          <Breadcrumb
            style={{ flex: 1 }}
            items={crumbs.map(label => ({ title: label }))}
          />

          <Space size={8}>
            <Input
              prefix={<SearchOutlined style={{ color: token.colorTextQuaternary }} />}
              placeholder="검색..."
              variant="filled"
              style={{ width: 180 }}
              size="small"
            />

            <Badge dot>
              <Button type="text" icon={<BellOutlined style={{ fontSize: 17 }} />} />
            </Badge>

            <Dropdown menu={avatarMenu} placement="bottomRight" trigger={['click']}>
              <Avatar size={32} style={{ backgroundColor: '#009688', cursor: 'pointer' }}>
                {user?.name?.[0] ?? '관'}
              </Avatar>
            </Dropdown>
          </Space>
        </Header>

        {/* Content */}
        <Content style={{ padding: 24, background: token.colorBgLayout }}>
          <div style={{ marginBottom: 16 }}>
            <h1 className="text-heading3" style={{ margin: 0, color: token.colorText }}>{pageTitle}</h1>
          </div>
          <Outlet />
        </Content>
      </Layout>
    </Layout>
  )
}
