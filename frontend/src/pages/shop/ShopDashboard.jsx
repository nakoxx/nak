import { Row, Col, Card, Statistic, Table, Tag } from 'antd'
import {
  ShoppingCartOutlined, RiseOutlined, UserAddOutlined, WarningOutlined,
  ArrowUpOutlined, ArrowDownOutlined,
} from '@ant-design/icons'
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts'

const stats = [
  { title: '오늘 주문', value: 247, suffix: '건', change: '+12%', up: true, icon: <ShoppingCartOutlined />, color: '#4D89EA' },
  { title: '오늘 매출', value: 3842000, prefix: '₩', change: '+8.4%', up: true, icon: <RiseOutlined />, color: '#63BA1B' },
  { title: '신규 회원', value: 34, suffix: '명', change: '-3%', up: false, icon: <UserAddOutlined />, color: '#67B9F7' },
  { title: '재고 부족', value: 8, suffix: '개', change: '+2', up: false, icon: <WarningOutlined />, color: '#FFB13D' },
]

const chartData = [
  { day: '월', sales: 2400000 },
  { day: '화', sales: 3100000 },
  { day: '수', sales: 2800000 },
  { day: '목', sales: 3600000 },
  { day: '금', sales: 4200000 },
  { day: '토', sales: 5100000 },
  { day: '일', sales: 3842000 },
]

const recentOrders = [
  { key: '1', id: '#0518-001', customer: '김민수', product: '나이키 에어맥스 270', amount: 179000, status: '결제완료' },
  { key: '2', id: '#0518-002', customer: '이지은', product: '아디다스 울트라부스트 22', amount: 219000, status: '배송중' },
  { key: '3', id: '#0518-003', customer: '박준혁', product: '뉴발란스 574', amount: 109000, status: '배송완료' },
  { key: '4', id: '#0518-004', customer: '최서연', product: '반스 올드스쿨', amount: 89000, status: '취소' },
  { key: '5', id: '#0518-005', customer: '정다은', product: '컨버스 척테일러', amount: 79000, status: '결제완료' },
]

const statusColor = { 결제완료: 'blue', 배송중: 'processing', 배송완료: 'success', 취소: 'error' }

const columns = [
  {
    title: '주문번호', dataIndex: 'id', key: 'id', width: 110,
    render: v => <span className="text-body4" style={{ fontFamily: 'monospace', color: '#94a3b8' }}>{v}</span>,
  },
  { title: '고객명', dataIndex: 'customer', key: 'customer', width: 80 },
  { title: '상품', dataIndex: 'product', key: 'product', ellipsis: true },
  { title: '금액', dataIndex: 'amount', key: 'amount', width: 110, render: v => `₩${v.toLocaleString()}` },
  { title: '상태', dataIndex: 'status', key: 'status', width: 90, render: v => <Tag color={statusColor[v]}>{v}</Tag> },
]

const topProducts = ['나이키 에어맥스 270', '아디다스 삼바', '뉴발란스 992', '반스 올드스쿨', '컨버스 척테일러']

export default function ShopDashboard() {
  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
      <Row gutter={16}>
        {stats.map(({ title, value, prefix, suffix, change, up, icon, color }) => (
          <Col key={title} xs={12} lg={6}>
            <Card size="small" variant="outlined">
              <Statistic
                title={
                  <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                    <span className="text-body2">{title}</span>
                    <span className="text-body3" style={{ fontWeight: 600, color: up ? '#63BA1B' : '#FF4032' }}>
                      {up ? <ArrowUpOutlined /> : <ArrowDownOutlined />} {change}
                    </span>
                  </div>
                }
                value={value}
                prefix={<span style={{ color, marginRight: 4 }}>{icon}{prefix ?? ''}</span>}
                suffix={suffix ? <span className="text-subtitle3">{suffix}</span> : undefined}
                valueStyle={{ fontSize: 22, fontWeight: 700 }}
                formatter={prefix ? v => v.toLocaleString() : undefined}
              />
            </Card>
          </Col>
        ))}
      </Row>

      <Row gutter={16}>
        <Col xs={24} lg={16}>
          <Card title={<span className="text-subtitle3">주간 매출 현황</span>} size="small" variant="outlined">
            <ResponsiveContainer width="100%" height={200}>
              <BarChart data={chartData} barSize={28}>
                <CartesianGrid strokeDasharray="3 3" stroke="#f1f5f9" />
                <XAxis dataKey="day" tick={{ fontSize: 12, fill: '#94a3b8' }} axisLine={false} tickLine={false} />
                <YAxis tickFormatter={v => `${(v / 10000).toFixed(0)}만`} tick={{ fontSize: 11, fill: '#94a3b8' }} axisLine={false} tickLine={false} />
                <Tooltip formatter={v => [`₩${v.toLocaleString()}`, '매출']} contentStyle={{ borderRadius: 8, fontSize: 12 }} />
                <Bar dataKey="sales" fill="#4D89EA" radius={[4, 4, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </Card>
        </Col>

        <Col xs={24} lg={8}>
          <Card title={<span className="text-subtitle3">인기 상품 TOP 5</span>} size="small" variant="outlined" style={{ height: '100%' }}>
            <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
              {topProducts.map((name, i) => (
                <div key={name} style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
                  <div style={{
                    width: 22, height: 22, borderRadius: '50%', display: 'flex', alignItems: 'center',
                    justifyContent: 'center', fontWeight: 700, flexShrink: 0,
                    background: i === 0 ? '#FFB13D' : i === 1 ? '#94a3b8' : i === 2 ? '#fb923c' : '#e2e8f0',
                    color: i < 3 ? '#fff' : '#64748b',
                  }}>
                    <span className="text-body4">{i + 1}</span>
                  </div>
                  <span className="text-body2" style={{ flex: 1, overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>{name}</span>
                  <div style={{ width: 60, background: '#f1f5f9', borderRadius: 4, height: 6 }}>
                    <div style={{ width: `${100 - i * 18}%`, background: '#4D89EA', borderRadius: 4, height: 6 }} />
                  </div>
                </div>
              ))}
            </div>
          </Card>
        </Col>
      </Row>

      <Card
        title={<span className="text-subtitle3">최근 주문</span>}
        size="small"
        extra={<a href="#" className="text-body3">전체보기</a>}
        variant="outlined"
      >
        <Table
          dataSource={recentOrders}
          columns={columns}
          pagination={false}
          size="small"
          rowHoverable
        />
      </Card>
    </div>
  )
}
