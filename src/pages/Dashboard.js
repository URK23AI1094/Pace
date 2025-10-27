import React, { useState, useEffect, useMemo } from 'react';
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  BarElement,
  Title,
  Tooltip,
  Legend,
} from 'chart.js';
import { Bar } from 'react-chartjs-2';
import { 
  PageTitle, 
  DashboardGrid, 
  StatCard, 
  StatNumber, 
  StatLabel, 
  ChartContainer,
  Card,
  CardTitle,
  SectionTitle
} from '../styles';

// Register Chart.js components
ChartJS.register(
  CategoryScale,
  LinearScale,
  BarElement,
  Title,
  Tooltip,
  Legend
);

/**
 * Dashboard Component
 * 
 * Features:
 * - Statistical overview cards using useState
 * - Weekly productivity chart using Chart.js and react-chartjs-2
 * - Data fetching simulation with useEffect
 * - Memoized chart data using useMemo for performance
 * - Responsive grid layout
 */
const Dashboard = () => {
  // State management with useState hook
  const [stats, setStats] = useState({
    totalProjects: 0,
    completedTasks: 0,
    inProgressTasks: 0,
    totalHours: 0
  });

  const [productivityData, setProductivityData] = useState([]);
  const [loading, setLoading] = useState(true);

  // Simulate data fetching with useEffect
  useEffect(() => {
    // Simulate API call
    const fetchDashboardData = async () => {
      try {
        // Simulated delay
        await new Promise(resolve => setTimeout(resolve, 1000));
        
        // Mock data
        setStats({
          totalProjects: 12,
          completedTasks: 48,
          inProgressTasks: 23,
          totalHours: 156
        });

        // Mock weekly productivity data
        setProductivityData([
          { day: 'Monday', hours: 8, tasks: 5 },
          { day: 'Tuesday', hours: 6, tasks: 4 },
          { day: 'Wednesday', hours: 9, tasks: 7 },
          { day: 'Thursday', hours: 7, tasks: 6 },
          { day: 'Friday', hours: 8, tasks: 8 },
          { day: 'Saturday', hours: 4, tasks: 3 },
          { day: 'Sunday', hours: 2, tasks: 1 }
        ]);

        setLoading(false);
      } catch (error) {
        console.error('Error fetching dashboard data:', error);
        setLoading(false);
      }
    };

    fetchDashboardData();
  }, []); // Empty dependency array - runs once on mount

  // Memoized chart configuration for performance optimization
  const chartData = useMemo(() => ({
    labels: productivityData.map(item => item.day),
    datasets: [
      {
        label: 'Hours Worked',
        data: productivityData.map(item => item.hours),
        backgroundColor: 'rgba(37, 99, 235, 0.8)',
        borderColor: 'rgba(37, 99, 235, 1)',
        borderWidth: 1,
        borderRadius: 4,
      },
      {
        label: 'Tasks Completed',
        data: productivityData.map(item => item.tasks),
        backgroundColor: 'rgba(16, 185, 129, 0.8)',
        borderColor: 'rgba(16, 185, 129, 1)',
        borderWidth: 1,
        borderRadius: 4,
      }
    ],
  }), [productivityData]);

  const chartOptions = useMemo(() => ({
    responsive: true,
    maintainAspectRatio: false,
    plugins: {
      legend: {
        position: 'top',
      },
      title: {
        display: true,
        text: 'Weekly Productivity Overview',
        font: {
          size: 16,
          weight: 'bold'
        }
      },
      tooltip: {
        mode: 'index',
        intersect: false,
      }
    },
    scales: {
      x: {
        grid: {
          display: false,
        },
      },
      y: {
        beginAtZero: true,
        grid: {
          color: 'rgba(0, 0, 0, 0.1)',
        },
      },
    },
    interaction: {
      mode: 'nearest',
      axis: 'x',
      intersect: false
    }
  }), []);

  if (loading) {
    return (
      <div>
        <PageTitle>Dashboard</PageTitle>
        <p>Loading dashboard data...</p>
      </div>
    );
  }

  return (
    <div>
      <PageTitle>Dashboard</PageTitle>
      
      {/* Statistics Overview */}
      <SectionTitle>Overview</SectionTitle>
      <DashboardGrid>
        <StatCard>
          <StatNumber>{stats.totalProjects}</StatNumber>
          <StatLabel>Total Projects</StatLabel>
        </StatCard>
        
        <StatCard>
          <StatNumber>{stats.completedTasks}</StatNumber>
          <StatLabel>Completed Tasks</StatLabel>
        </StatCard>
        
        <StatCard>
          <StatNumber>{stats.inProgressTasks}</StatNumber>
          <StatLabel>In Progress</StatLabel>
        </StatCard>
        
        <StatCard>
          <StatNumber>{stats.totalHours}</StatNumber>
          <StatLabel>Total Hours</StatLabel>
        </StatCard>
      </DashboardGrid>

      {/* Weekly Productivity Chart */}
      <SectionTitle>Weekly Productivity</SectionTitle>
      <ChartContainer>
        <Bar data={chartData} options={chartOptions} />
      </ChartContainer>

      {/* Recent Activity */}
      <SectionTitle>Recent Activity</SectionTitle>
      <Card>
        <CardTitle>Latest Updates</CardTitle>
        <ul style={{ margin: 0, paddingLeft: '1.5rem' }}>
          <li>Completed "API Integration" task</li>
          <li>Started new project: Mobile App Development</li>
          <li>Updated project timeline for Web Dashboard</li>
          <li>Added 3 new tasks to Backend Development</li>
        </ul>
      </Card>
    </div>
  );
};

export default Dashboard;