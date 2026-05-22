import { Result } from 'antd'
import { ToolOutlined } from '@ant-design/icons'

export default function Placeholder({ title }) {
  return (
    <Result
      icon={<ToolOutlined style={{ color: '#94a3b8' }} />}
      title={<span className="text-heading3">{title} 페이지 준비 중</span>}
      subTitle={<span className="text-body2">해당 기능은 현재 개발 중입니다.</span>}
    />
  )
}
