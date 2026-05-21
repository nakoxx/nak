import { Row, Col, Card, Statistic, List, Tag, Badge } from 'antd'
import { TeamOutlined, FileProtectOutlined, ClockCircleOutlined, BellOutlined } from '@ant-design/icons'

const stats = [
  { title: '미결재 문서', value: 12, suffix: '건', icon: <FileProtectOutlined />, color: '#4D89EA' },
  { title: '오늘 출근자', value: 48, suffix: '명', icon: <TeamOutlined />, color: '#63BA1B' },
  { title: '지각/결근', value: 3, suffix: '명', icon: <ClockCircleOutlined />, color: '#FF4032' },
  { title: '새 공지사항', value: 5, suffix: '건', icon: <BellOutlined />, color: '#FFB13D' },
]

const notices = [
  { title: '2026년 하계 휴가 일정 안내', date: '05-17', tag: '공지', danger: false },
  { title: '보안 정책 업데이트 안내', date: '05-15', tag: '필독', danger: true },
  { title: '사내 시스템 점검 안내 (5/20 02:00~04:00)', date: '05-14', tag: '공지', danger: false },
  { title: '경비 처리 마감일 안내', date: '05-12', tag: '안내', danger: false },
]

const approvals = [
  { title: '출장신청서 - 김철수', status: '대기', date: '05-18' },
  { title: '휴가신청서 - 이영희', status: '대기', date: '05-18' },
  { title: '구매품의서 - 박민준', status: '반려', date: '05-17' },
  { title: '업무협조전 - 최수진', status: '승인', date: '05-16' },
]

const statusColor = { 대기: 'warning', 승인: 'success', 반려: 'error' }

export default function GroupwareDashboard() {
  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
      <Row gutter={16}>
        {stats.map(({ title, value, suffix, icon, color }) => (
          <Col key={title} xs={12} lg={6}>
            <Card size="small" variant="outlined">
              <Statistic
                title={<span className="text-body2">{title}</span>}
                value={value}
                suffix={<span className="text-subtitle3">{suffix}</span>}
                prefix={<span style={{ color, marginRight: 4 }}>{icon}</span>}
                valueStyle={{ fontSize: 24, fontWeight: 700 }}
              />
            </Card>
          </Col>
        ))}
      </Row>

      <Row gutter={16}>
        <Col xs={24} lg={12}>
          <Card
            title={<span className="text-subtitle3">최근 공지사항</span>}
            size="small"
            extra={<a href="#" className="text-body3" style={{ color: '#0D7066' }}>더보기</a>}
            variant="outlined"
          >
            <List
              size="small"
              dataSource={notices}
              renderItem={({ title, date, tag, danger }) => (
                <List.Item
                  extra={<span className="text-body4" style={{ color: '#94a3b8' }}>{date}</span>}
                  style={{ cursor: 'pointer' }}
                >
                  <List.Item.Meta
                    avatar={<Tag color={danger ? 'red' : 'default'} style={{ margin: 0 }}>{tag}</Tag>}
                    title={<span className="text-body2">{title}</span>}
                  />
                </List.Item>
              )}
            />
          </Card>
        </Col>

        <Col xs={24} lg={12}>
          <Card
            title={<span className="text-subtitle3">결재 현황</span>}
            size="small"
            extra={<a href="#" className="text-body3" style={{ color: '#0D7066' }}>더보기</a>}
            variant="outlined"
          >
            <List
              size="small"
              dataSource={approvals}
              renderItem={({ title, status, date }) => (
                <List.Item
                  extra={<span className="text-body4" style={{ color: '#94a3b8' }}>{date}</span>}
                  style={{ cursor: 'pointer' }}
                >
                  <List.Item.Meta
                    avatar={<Badge status={statusColor[status]} text={<Tag color={statusColor[status]}>{status}</Tag>} />}
                    title={<span className="text-body2">{title}</span>}
                  />
                </List.Item>
              )}
            />
          </Card>
        </Col>
      </Row>
    </div>
  )
}
