import { useState } from "react";
import { useNavigate, useLocation } from "react-router-dom";
import { Layout, Menu, Avatar, Typography } from "antd";
import {
  DashboardOutlined,
  BellOutlined,
  FileTextOutlined,
  FileProtectOutlined,
  ClockCircleOutlined,
  CalendarOutlined,
  TeamOutlined,
  MessageOutlined,
  BarChartOutlined,
  ShoppingOutlined,
  ShoppingCartOutlined,
  UserOutlined,
  CreditCardOutlined,
  LineChartOutlined,
  SettingOutlined,
  BankOutlined,
  ShopOutlined,
  BgColorsOutlined,
} from "@ant-design/icons";

const { Sider } = Layout;
const { Text } = Typography;

const groupwareItems = [
  { key: "/groupware", icon: <DashboardOutlined />, label: "대시보드" },
  { key: "/groupware/notice", icon: <BellOutlined />, label: "공지사항" },
  { key: "/groupware/board", icon: <FileTextOutlined />, label: "게시판" },
  {
    key: "/groupware/approval",
    icon: <FileProtectOutlined />,
    label: "전자결재",
  },
  {
    key: "/groupware/attendance",
    icon: <ClockCircleOutlined />,
    label: "근태관리",
  },
  { key: "/groupware/calendar", icon: <CalendarOutlined />, label: "캘린더" },
  { key: "/groupware/org", icon: <TeamOutlined />, label: "조직도" },
  { key: "/groupware/messenger", icon: <MessageOutlined />, label: "메신저" },
  { key: "/groupware/users", icon: <UserOutlined />, label: "사용자 관리" },
];

const shopItems = [
  { key: "/shop", icon: <BarChartOutlined />, label: "대시보드" },
  { key: "/shop/products", icon: <ShoppingOutlined />, label: "상품관리" },
  { key: "/shop/orders", icon: <ShoppingCartOutlined />, label: "주문관리" },
  { key: "/shop/members", icon: <UserOutlined />, label: "회원관리" },
  { key: "/shop/settlement", icon: <CreditCardOutlined />, label: "정산관리" },
  { key: "/shop/stats", icon: <LineChartOutlined />, label: "통계/분석" },
  { key: "/shop/settings", icon: <SettingOutlined />, label: "설정" },
];

const menuItems = [
  {
    key: "groupware",
    icon: <BankOutlined />,
    label: "그룹웨어",
    children: groupwareItems,
  },
  {
    key: "shop",
    icon: <ShopOutlined />,
    label: "쇼핑몰 관리",
    children: shopItems,
  },
  { type: "divider" },
  { key: "/design", icon: <BgColorsOutlined />, label: "디자인 시스템" },
];

export default function Sidebar({ collapsed, onCollapse }) {
  const navigate = useNavigate();
  const location = useLocation();

  const section = location.pathname.startsWith("/shop")
    ? "shop"
    : location.pathname.startsWith("/groupware")
      ? "groupware"
      : null;
  const defaultOpenKeys = collapsed || !section ? [] : [section];

  return (
    <Sider
      theme="light"
      collapsible
      collapsed={collapsed}
      onCollapse={onCollapse}
      width={220}
      collapsedWidth={64}
      trigger={null}
      style={{
        height: "100vh",
        position: "fixed",
        left: 0,
        top: 0,
        bottom: 0,
        overflow: "auto",
        borderRight: "1px solid #f0f0f0",
      }}>
      {/* Logo */}
      <div
        style={{
          height: 56,
          display: "flex",
          alignItems: "center",
          padding: "0 16px",
          gap: 10,
          borderBottom: "1px solid #f0f0f0",
        }}>
        <div style={{ width: 32, height: 32, flexShrink: 0 }}>
          <svg
            xmlns="http://www.w3.org/2000/svg"
            viewBox="130 140 430 340"
            width="32"
            height="32">
            <g fill="#009688">
              <path
                d="M 150,200
                       L 380,200
                       A 20,20 0 0 1 400,220
                       L 400,240
                       A 20,20 0 0 0 420,260
                       L 530,260
                       A 20,20 0 0 1 550,280
                       L 550,450
                       A 20,20 0 0 1 530,470
                       L 380,470
                       A 20,20 0 0 1 360,450
                       L 360,420
                       A 20,20 0 0 0 340,400
                       L 240,400
                       L 240,260
                       A 20,20 0 0 0 220,240
                       L 150,240
                       A 20,20 0 0 1 130,220
                       L 130,200
                       A 20,20 0 0 1 150,200 Z"
              />
              <rect x="380" y="140" width="100" height="100" rx="20" ry="20" />
              <rect x="240" y="410" width="100" height="100" rx="20" ry="20" />
            </g>
          </svg>
        </div>
        {!collapsed && (
          <Text
            strong
            className="text-subtitle1"
            style={{ whiteSpace: "nowrap" }}>
            NAK Admin
          </Text>
        )}
      </div>

      {/* Menu */}
      <Menu
        theme="light"
        mode="inline"
        selectedKeys={[location.pathname]}
        defaultOpenKeys={defaultOpenKeys}
        items={menuItems}
        onClick={({ key }) => navigate(key)}
        style={{ border: "none", marginTop: 4 }}
      />

      {/* User profile */}
      {!collapsed && (
        <div
          style={{
            position: "absolute",
            bottom: 0,
            left: 0,
            right: 0,
            padding: "12px 16px",
            borderTop: "1px solid #f0f0f0",
            display: "flex",
            alignItems: "center",
            gap: 10,
            cursor: "pointer",
          }}>
          <Avatar
            size={32}
            style={{ backgroundColor: "#009688", flexShrink: 0 }}>
            관
          </Avatar>
          <div style={{ minWidth: 0 }}>
            <Text
              strong
              className="text-subtitle3"
              style={{ display: "block" }}>
              관리자
            </Text>
            <Text type="secondary" className="text-body4">
              admin@nak.com
            </Text>
          </div>
        </div>
      )}
    </Sider>
  );
}
