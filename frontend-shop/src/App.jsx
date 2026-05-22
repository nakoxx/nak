import { BrowserRouter, Routes, Route, Navigate, useNavigate, useLocation } from 'react-router-dom'
import ShopLayout    from '@/components/layout/ShopLayout'
import ProtectedRoute from '@/components/layout/ProtectedRoute'

import Home          from '@/pages/Home'
import ProductList   from '@/pages/products/ProductList'
import ProductDetail from '@/pages/products/ProductDetail'
import Search        from '@/pages/Search'
import Cart          from '@/pages/Cart'
import Order         from '@/pages/Order'
import OrderComplete from '@/pages/OrderComplete'
import Login         from '@/pages/auth/Login'
import Signup        from '@/pages/auth/Signup'
import OrderHistory  from '@/pages/mypage/OrderHistory'
import OrderDetail   from '@/pages/mypage/OrderDetail'
import Wishlist      from '@/pages/mypage/Wishlist'
import Profile       from '@/pages/mypage/Profile'

const IS_DEV = import.meta.env.DEV

const DesignSystem = IS_DEV
  ? (await import('@/pages/dev/DesignSystem')).default
  : null

function DevButton() {
  const navigate = useNavigate()
  const location = useLocation()
  if (!IS_DEV || location.pathname === '/dev/design') return null
  return (
    <button
      onClick={() => navigate('/dev/design')}
      title="Design System"
      className="fixed bottom-5 right-5 z-50 size-10 rounded-full bg-primary text-primary-foreground text-xs font-bold shadow-lg hover:bg-primary/90 transition-colors"
    >
      DS
    </button>
  )
}

export default function App() {
  return (
    <BrowserRouter>
      <DevButton />
      <Routes>
        <Route element={<ShopLayout />}>
          {/* 공개 */}
          <Route path="/"             element={<Home />} />
          <Route path="/products"     element={<ProductList />} />
          <Route path="/products/:id" element={<ProductDetail />} />
          <Route path="/search"       element={<Search />} />
          <Route path="/cart"         element={<Cart />} />
          <Route path="/auth/login"   element={<Login />} />
          <Route path="/auth/signup"  element={<Signup />} />

          {/* 로그인 필요 */}
          <Route element={<ProtectedRoute />}>
            <Route path="/order"              element={<Order />} />
            <Route path="/order/complete"     element={<OrderComplete />} />
            <Route path="/mypage"             element={<Navigate to="/mypage/orders" replace />} />
            <Route path="/mypage/orders"      element={<OrderHistory />} />
            <Route path="/mypage/orders/:id"  element={<OrderDetail />} />
            <Route path="/mypage/wishlist"    element={<Wishlist />} />
            <Route path="/mypage/profile"     element={<Profile />} />
          </Route>

          <Route path="*" element={<Navigate to="/" replace />} />
        </Route>

        {/* dev only — 레이아웃 밖 */}
        {IS_DEV && <Route path="/dev/design" element={<DesignSystem />} />}
      </Routes>
    </BrowserRouter>
  )
}
