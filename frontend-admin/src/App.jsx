import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom'
import { ConfigProvider } from 'antd'
import koKR from 'antd/locale/ko_KR'
import AdminLayout from './layouts/AdminLayout'
import PrivateRoute from './components/PrivateRoute'
import Login from './pages/Login'
import GroupwareDashboard from './pages/groupware/Dashboard'
import UserManagement from './pages/groupware/UserManagement'
import ShopDashboard from './pages/shop/ShopDashboard'
import Placeholder from './pages/Placeholder'
import DesignSystem from './pages/design/DesignSystem'

const theme = {
  token: {
    colorPrimary: '#009688',
    fontFamily: "'Pretendard', sans-serif",
    borderRadius: 4,
  },
  components: {
    Menu: {
      itemColor: '#303133',
      itemHoverColor: '#009688',
      itemHoverBg: '#F0FAF9',
      itemSelectedColor: '#009688',
      itemSelectedBg: '#E6F5F3',
    },
  },
}

export default function App() {
  return (
    <ConfigProvider locale={koKR} theme={theme}>
      <BrowserRouter>
        <Routes>
          {/* 공개 라우트 */}
          <Route path="/login" element={<Login />} />

          {/* 인증 필요 라우트 */}
          <Route element={<PrivateRoute />}>
            <Route path="/" element={<Navigate to="/groupware" replace />} />
            <Route element={<AdminLayout />}>
              <Route path="/groupware" element={<GroupwareDashboard />} />
              <Route path="/groupware/notice" element={<Placeholder title="공지사항" />} />
              <Route path="/groupware/board" element={<Placeholder title="게시판" />} />
              <Route path="/groupware/approval" element={<Placeholder title="전자결재" />} />
              <Route path="/groupware/attendance" element={<Placeholder title="근태관리" />} />
              <Route path="/groupware/calendar" element={<Placeholder title="캘린더" />} />
              <Route path="/groupware/org" element={<Placeholder title="조직도" />} />
              <Route path="/groupware/messenger" element={<Placeholder title="메신저" />} />
              <Route path="/groupware/users" element={<UserManagement />} />

              <Route path="/shop" element={<ShopDashboard />} />
              <Route path="/shop/products" element={<Placeholder title="상품관리" />} />
              <Route path="/shop/orders" element={<Placeholder title="주문관리" />} />
              <Route path="/shop/members" element={<Placeholder title="회원관리" />} />
              <Route path="/shop/settlement" element={<Placeholder title="정산관리" />} />
              <Route path="/shop/stats" element={<Placeholder title="통계/분석" />} />
              <Route path="/shop/settings" element={<Placeholder title="설정" />} />

              <Route path="/design" element={<DesignSystem />} />
            </Route>
          </Route>
        </Routes>
      </BrowserRouter>
    </ConfigProvider>
  )
}
