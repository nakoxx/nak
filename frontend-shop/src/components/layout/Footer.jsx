import { Link } from 'react-router-dom'

const LINKS = [
  { label: '이용약관',       to: '/terms' },
  { label: '개인정보처리방침', to: '/privacy' },
  { label: '공지사항',       to: '/notice' },
  { label: '고객센터',       to: '/support' },
]

export default function Footer() {
  return (
    <footer className="border-t border-border bg-muted/40 mt-auto">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 py-10">
        <div className="flex flex-col md:flex-row md:items-start md:justify-between gap-6">

          {/* 브랜드 */}
          <div className="space-y-2">
            <p className="text-xl font-black text-primary">NAK</p>
            <p className="text-sm text-muted-foreground">
              고객의 일상을 더 풍요롭게 만드는 쇼핑몰
            </p>
          </div>

          {/* 링크 */}
          <nav>
            <ul className="flex flex-wrap gap-x-6 gap-y-2">
              {LINKS.map(({ label, to }) => (
                <li key={to}>
                  <Link
                    to={to}
                    className="text-sm text-muted-foreground hover:text-foreground transition-colors"
                  >
                    {label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>
        </div>

        {/* 사업자 정보 */}
        <div className="mt-8 pt-6 border-t border-border space-y-1">
          <p className="text-xs text-muted-foreground">
            상호명: NAK 주식회사 &nbsp;|&nbsp; 대표: 홍길동 &nbsp;|&nbsp;
            사업자등록번호: 000-00-00000 &nbsp;|&nbsp; 통신판매업신고: 제0000-서울-0000호
          </p>
          <p className="text-xs text-muted-foreground">
            주소: 서울특별시 강남구 테헤란로 00길 00 &nbsp;|&nbsp;
            고객센터: 1588-0000 (평일 10:00 ~ 18:00)
          </p>
          <p className="text-xs text-muted-foreground mt-3">
            © {new Date().getFullYear()} NAK Inc. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  )
}
