import { useState } from 'react'
import { Link, useNavigate, useLocation } from 'react-router-dom'
import { useAuthStore } from '@/stores/authStore'
import { useCartStore } from '@/stores/cartStore'
import { Button } from '@/components/ui/button'
import { Input }  from '@/components/ui/input'

const NAV_LINKS = [
  { label: '전체 상품', to: '/products' },
  { label: '신상품',    to: '/products?sort=newest' },
  { label: '베스트',    to: '/products?sort=best' },
  { label: '세일',      to: '/products?sale=true' },
]

export default function Header() {
  const navigate    = useNavigate()
  const location    = useLocation()
  const { isLoggedIn, user, logout } = useAuthStore()
  const cartCount   = useCartStore((s) => s.items.reduce((n, i) => n + i.qty, 0))
  const [query, setQuery] = useState('')

  const handleSearch = (e) => {
    e.preventDefault()
    if (query.trim()) navigate(`/search?q=${encodeURIComponent(query.trim())}`)
  }

  const handleLogout = async () => {
    await logout()
    navigate('/')
  }

  const isActive = (to) => location.pathname === to.split('?')[0]

  return (
    <header className="sticky top-0 z-40 bg-background border-b border-border">
      {/* 상단 바 */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        <div className="flex items-center justify-between h-16 gap-4">

          {/* 로고 */}
          <Link to="/" className="text-2xl font-black text-primary shrink-0 tracking-tight">
            NAK
          </Link>

          {/* 검색 */}
          <form onSubmit={handleSearch} className="flex-1 max-w-md">
            <div className="relative">
              <Input
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="상품 검색..."
                className="h-9 pl-4 pr-10 rounded-full bg-muted border-0 focus-visible:ring-1"
              />
              <button
                type="submit"
                className="absolute right-3 top-1/2 -translate-y-1/2 text-muted-foreground hover:text-foreground transition-colors"
              >
                <SearchIcon />
              </button>
            </div>
          </form>

          {/* 우측 액션 */}
          <div className="flex items-center gap-1 shrink-0">
            {/* 장바구니 */}
            <Button variant="ghost" size="icon" asChild className="relative">
              <Link to="/cart">
                <CartIcon />
                {cartCount > 0 && (
                  <span className="absolute -top-0.5 -right-0.5 size-4 rounded-full bg-primary text-primary-foreground text-[10px] font-bold flex items-center justify-center leading-none">
                    {cartCount > 99 ? '99+' : cartCount}
                  </span>
                )}
              </Link>
            </Button>

            {/* 인증 */}
            {isLoggedIn ? (
              <div className="flex items-center gap-1">
                <Button variant="ghost" size="sm" asChild>
                  <Link to="/mypage/orders">
                    <UserIcon className="size-4 mr-1" />
                    {user?.name ?? '마이페이지'}
                  </Link>
                </Button>
                <Button variant="ghost" size="sm" onClick={handleLogout} className="text-muted-foreground">
                  로그아웃
                </Button>
              </div>
            ) : (
              <div className="flex items-center gap-1">
                <Button variant="ghost" size="sm" asChild>
                  <Link to="/auth/login">로그인</Link>
                </Button>
                <Button size="sm" asChild>
                  <Link to="/auth/signup">회원가입</Link>
                </Button>
              </div>
            )}
          </div>
        </div>
      </div>

      {/* GNB */}
      <nav className="border-t border-border/60">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <ul className="flex gap-0">
            {NAV_LINKS.map(({ label, to }) => (
              <li key={to}>
                <Link
                  to={to}
                  className={[
                    'inline-block px-4 py-2.5 text-sm font-medium transition-colors relative',
                    isActive(to)
                      ? 'text-primary after:absolute after:bottom-0 after:left-4 after:right-4 after:h-0.5 after:bg-primary after:rounded-full'
                      : 'text-muted-foreground hover:text-foreground',
                  ].join(' ')}
                >
                  {label}
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </nav>
    </header>
  )
}

// ── 인라인 아이콘 ─────────────────────────────────────────────
function SearchIcon() {
  return (
    <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24"
      fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <circle cx="11" cy="11" r="8" /><path d="m21 21-4.3-4.3" />
    </svg>
  )
}

function CartIcon() {
  return (
    <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24"
      fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M6 2 3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4z" />
      <line x1="3" x2="21" y1="6" y2="6" />
      <path d="M16 10a4 4 0 0 1-8 0" />
    </svg>
  )
}

function UserIcon({ className }) {
  return (
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24"
      fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"
      className={className}>
      <circle cx="12" cy="8" r="4" /><path d="M4 20c0-4 3.6-7 8-7s8 3 8 7" />
    </svg>
  )
}
