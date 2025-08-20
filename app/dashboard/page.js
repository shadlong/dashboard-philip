"use client";

import React, { useEffect } from 'react';
import { 
  Layout, 
  Card, 
  Typography, 
  Space, 
  Button, 
  Avatar, 
  Menu,
  message 
} from 'antd';
import { 
  UserOutlined, 
  IdcardOutlined, 
  BookOutlined, 
  TrophyOutlined, 
  CheckCircleOutlined,
  HomeOutlined,
  LogoutOutlined
} from '@ant-design/icons';
import Link from 'next/link';

const { Header, Content } = Layout;
const { Title, Text, Paragraph } = Typography;

// Mock student data
const studentData = {
  fullName: "Alexandra Johnson",
  studentId: "STU2024001",
  currentSemester: "Spring 2024",
  gpa: 3.85,
  activeStatus: "Active",
  avatarUrl: "/avatar-placeholder.png"
};

export default function StudentDashboard() {
  useEffect(() => {
    // Show welcome notification when page loads
    message.success({
      content: `Welcome back, ${studentData.fullName}!`,
      duration: 3,
      style: {
        marginTop: '20px',
      },
    });
  }, []);

  return (
    <Layout style={{ minHeight: '100vh' }}>
      <Header style={{ 
        display: 'flex', 
        alignItems: 'center',
        backgroundColor: '#001529',
        padding: '0 24px'
      }}>
        <div style={{ 
          color: 'white', 
          fontSize: '18px', 
          fontWeight: 'bold',
          marginRight: 'auto'
        }}>
          Student Portal
        </div>
        <Menu
          theme="dark"
          mode="horizontal"
          selectedKeys={['dashboard']}
          style={{ backgroundColor: 'transparent', border: 'none' }}
          items={[
            {
              key: 'home',
              icon: <HomeOutlined />,
              label: <Link href="/">Home</Link>,
            },
            {
              key: 'dashboard',
              icon: <UserOutlined />,
              label: 'Dashboard',
            },
            {
              key: 'logout',
              icon: <LogoutOutlined />,
              label: 'Logout',
            },
          ]}
        />
      </Header>

      <Content style={{ 
        padding: '24px', 
        backgroundColor: '#f5f5f5',
        minHeight: 'calc(100vh - 64px)'
      }}>
        <div style={{ maxWidth: '800px', margin: '0 auto' }}>
          <Title level={2} style={{ marginBottom: '24px', textAlign: 'center' }}>
            Student Dashboard
          </Title>

          <Card 
            style={{ 
              marginBottom: '24px',
              boxShadow: '0 4px 12px rgba(0, 0, 0, 0.1)'
            }}
          >
            <div style={{ display: 'flex', alignItems: 'center', marginBottom: '24px' }}>
              <Avatar 
                size={64} 
                icon={<UserOutlined />} 
                style={{ 
                  backgroundColor: '#1890ff',
                  marginRight: '16px'
                }}
              />
              <div>
                <Title level={3} style={{ margin: 0 }}>
                  {studentData.fullName}
                </Title>
                <Text type="secondary">Student Dashboard</Text>
              </div>
            </div>

            <Space direction="vertical" size="middle" style={{ width: '100%' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                <IdcardOutlined style={{ color: '#1890ff' }} />
                <Text strong>Student ID:</Text>
                <Text>{studentData.studentId}</Text>
              </div>

              <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                <BookOutlined style={{ color: '#1890ff' }} />
                <Text strong>Current Semester:</Text>
                <Text>{studentData.currentSemester}</Text>
              </div>

              <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                <TrophyOutlined style={{ color: '#1890ff' }} />
                <Text strong>GPA:</Text>
                <Text>{studentData.gpa}</Text>
              </div>

              <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                <CheckCircleOutlined style={{ color: '#52c41a' }} />
                <Text strong>Status:</Text>
                <Text type="success">{studentData.activeStatus}</Text>
              </div>
            </Space>
          </Card>

          <Card 
            title="Quick Actions" 
            style={{ 
              boxShadow: '0 4px 12px rgba(0, 0, 0, 0.1)'
            }}
          >
            <Space size="large" style={{ width: '100%', justifyContent: 'center' }}>
              <Button 
                type="primary" 
                size="large"
                icon={<UserOutlined />}
                style={{ minWidth: '120px' }}
              >
                View Profile
              </Button>
              <Button 
                size="large"
                icon={<LogoutOutlined />}
                style={{ minWidth: '120px' }}
              >
                Log Out
              </Button>
            </Space>
          </Card>
        </div>
      </Content>
    </Layout>
  );
}
