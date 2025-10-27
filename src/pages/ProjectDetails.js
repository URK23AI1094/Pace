import React, { useState, useEffect, useMemo } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import {
  PageTitle,
  Card,
  CardHeader,
  CardTitle,
  CardSubtitle,
  ProjectProgress,
  ProjectProgressBar,
  TaskList,
  TaskItem,
  TaskHeader,
  TaskTitle,
  TaskStatus,
  TaskDescription,
  TaskMeta,
  Button,
  ButtonGroup,
  FlexBetween,
  SectionTitle
} from '../styles';

/**
 * ProjectDetails Component
 * 
 * Features:
 * - Dynamic routing with useParams to get project ID
 * - Navigation with useNavigate
 * - Project data fetching with useEffect
 * - Task filtering and sorting with useMemo
 * - Progress calculation and visualization
 * - Responsive task management interface
 */
const ProjectDetails = () => {
  const { id } = useParams(); // Get project ID from URL
  const navigate = useNavigate();
  
  // State management
  const [project, setProject] = useState(null);
  const [tasks, setTasks] = useState([]);
  const [loading, setLoading] = useState(true);
  const [filter, setFilter] = useState('all'); // all, pending, in-progress, completed

  // Fetch project data based on ID
  useEffect(() => {
    const fetchProjectData = async () => {
      try {
        setLoading(true);
        
        // Simulate API call with project ID
        await new Promise(resolve => setTimeout(resolve, 800));
        
        // Mock project data based on ID
        const mockProjects = {
          '1': {
            id: 1,
            title: 'Web Dashboard Development',
            description: 'Building a comprehensive admin dashboard with React and Node.js',
            startDate: '2024-01-15',
            endDate: '2024-03-30',
            status: 'in-progress',
            progress: 65,
            team: ['John Doe', 'Jane Smith', 'Mike Johnson'],
            budget: 15000,
            client: 'TechCorp Inc.'
          },
          '2': {
            id: 2,
            title: 'Mobile App Development',
            description: 'Cross-platform mobile application using React Native',
            startDate: '2024-02-01',
            endDate: '2024-05-15',
            status: 'in-progress',
            progress: 30,
            team: ['Sarah Wilson', 'Tom Brown'],
            budget: 25000,
            client: 'StartupXYZ'
          },
          '3': {
            id: 3,
            title: 'API Integration Project',
            description: 'Integrating third-party APIs and building microservices',
            startDate: '2024-01-01',
            endDate: '2024-02-28',
            status: 'completed',
            progress: 100,
            team: ['Alex Chen', 'Maria Garcia'],
            budget: 8000,
            client: 'DataFlow Systems'
          }
        };

        const mockTasks = {
          '1': [
            {
              id: 1,
              title: 'Setup React Environment',
              description: 'Initialize React project with necessary dependencies',
              status: 'completed',
              assignee: 'John Doe',
              dueDate: '2024-01-20',
              priority: 'high'
            },
            {
              id: 2,
              title: 'Design Database Schema',
              description: 'Create and optimize database structure for the application',
              status: 'completed',
              assignee: 'Jane Smith',
              dueDate: '2024-01-25',
              priority: 'high'
            },
            {
              id: 3,
              title: 'Implement User Authentication',
              description: 'Build login/logout functionality with JWT tokens',
              status: 'in-progress',
              assignee: 'Mike Johnson',
              dueDate: '2024-02-10',
              priority: 'high'
            },
            {
              id: 4,
              title: 'Create Dashboard Components',
              description: 'Build reusable dashboard components and charts',
              status: 'in-progress',
              assignee: 'John Doe',
              dueDate: '2024-02-20',
              priority: 'medium'
            },
            {
              id: 5,
              title: 'API Documentation',
              description: 'Document all API endpoints and usage examples',
              status: 'pending',
              assignee: 'Jane Smith',
              dueDate: '2024-03-01',
              priority: 'low'
            },
            {
              id: 6,
              title: 'Performance Optimization',
              description: 'Optimize application performance and loading times',
              status: 'pending',
              assignee: 'Mike Johnson',
              dueDate: '2024-03-15',
              priority: 'medium'
            }
          ],
          '2': [
            {
              id: 7,
              title: 'Setup React Native Environment',
              description: 'Configure development environment for React Native',
              status: 'completed',
              assignee: 'Sarah Wilson',
              dueDate: '2024-02-05',
              priority: 'high'
            },
            {
              id: 8,
              title: 'Design App Architecture',
              description: 'Plan component structure and navigation flow',
              status: 'in-progress',
              assignee: 'Tom Brown',
              dueDate: '2024-02-15',
              priority: 'high'
            }
          ],
          '3': [
            {
              id: 9,
              title: 'Research API Requirements',
              description: 'Analyze third-party API documentation and requirements',
              status: 'completed',
              assignee: 'Alex Chen',
              dueDate: '2024-01-05',
              priority: 'high'
            },
            {
              id: 10,
              title: 'Implement API Endpoints',
              description: 'Build microservice endpoints for data processing',
              status: 'completed',
              assignee: 'Maria Garcia',
              dueDate: '2024-01-20',
              priority: 'high'
            }
          ]
        };

        const projectData = mockProjects[id];
        const projectTasks = mockTasks[id] || [];

        if (!projectData) {
          navigate('/'); // Redirect to dashboard if project not found
          return;
        }

        setProject(projectData);
        setTasks(projectTasks);
        setLoading(false);
      } catch (error) {
        console.error('Error fetching project data:', error);
        setLoading(false);
      }
    };

    fetchProjectData();
  }, [id, navigate]);

  // Memoized filtered tasks for performance
  const filteredTasks = useMemo(() => {
    if (filter === 'all') return tasks;
    return tasks.filter(task => task.status === filter);
  }, [tasks, filter]);

  // Memoized task statistics
  const taskStats = useMemo(() => {
    const total = tasks.length;
    const completed = tasks.filter(task => task.status === 'completed').length;
    const inProgress = tasks.filter(task => task.status === 'in-progress').length;
    const pending = tasks.filter(task => task.status === 'pending').length;
    
    return { total, completed, inProgress, pending };
  }, [tasks]);

  if (loading) {
    return (
      <div>
        <PageTitle>Loading Project...</PageTitle>
      </div>
    );
  }

  if (!project) {
    return (
      <div>
        <PageTitle>Project Not Found</PageTitle>
        <Button onClick={() => navigate('/')}>
          Back to Dashboard
        </Button>
      </div>
    );
  }

  return (
    <div>
      <FlexBetween style={{ marginBottom: '2rem' }}>
        <PageTitle>{project.title}</PageTitle>
        <Button onClick={() => navigate('/')}>
          Back to Dashboard
        </Button>
      </FlexBetween>

      {/* Project Overview */}
      <Card>
        <CardHeader>
          <CardTitle>Project Overview</CardTitle>
          <CardSubtitle>{project.description}</CardSubtitle>
        </CardHeader>
        
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: '1rem', marginBottom: '1rem' }}>
          <div>
            <strong>Client:</strong> {project.client}
          </div>
          <div>
            <strong>Start Date:</strong> {new Date(project.startDate).toLocaleDateString()}
          </div>
          <div>
            <strong>End Date:</strong> {new Date(project.endDate).toLocaleDateString()}
          </div>
          <div>
            <strong>Budget:</strong> ${project.budget.toLocaleString()}
          </div>
        </div>

        <div style={{ marginBottom: '1rem' }}>
          <strong>Team Members:</strong> {project.team.join(', ')}
        </div>

        <div>
          <FlexBetween style={{ marginBottom: '0.5rem' }}>
            <span><strong>Progress</strong></span>
            <span>{project.progress}%</span>
          </FlexBetween>
          <ProjectProgress>
            <ProjectProgressBar progress={project.progress} />
          </ProjectProgress>
        </div>
      </Card>

      {/* Task Statistics */}
      <SectionTitle>Task Overview</SectionTitle>
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(150px, 1fr))', gap: '1rem', marginBottom: '2rem' }}>
        <Card style={{ textAlign: 'center', padding: '1rem' }}>
          <div style={{ fontSize: '2rem', fontWeight: 'bold', color: '#2563eb' }}>{taskStats.total}</div>
          <div style={{ color: '#64748b', fontSize: '0.875rem' }}>TOTAL TASKS</div>
        </Card>
        <Card style={{ textAlign: 'center', padding: '1rem' }}>
          <div style={{ fontSize: '2rem', fontWeight: 'bold', color: '#10b981' }}>{taskStats.completed}</div>
          <div style={{ color: '#64748b', fontSize: '0.875rem' }}>COMPLETED</div>
        </Card>
        <Card style={{ textAlign: 'center', padding: '1rem' }}>
          <div style={{ fontSize: '2rem', fontWeight: 'bold', color: '#f59e0b' }}>{taskStats.inProgress}</div>
          <div style={{ color: '#64748b', fontSize: '0.875rem' }}>IN PROGRESS</div>
        </Card>
        <Card style={{ textAlign: 'center', padding: '1rem' }}>
          <div style={{ fontSize: '2rem', fontWeight: 'bold', color: '#64748b' }}>{taskStats.pending}</div>
          <div style={{ color: '#64748b', fontSize: '0.875rem' }}>PENDING</div>
        </Card>
      </div>

      {/* Task Filters */}
      <FlexBetween style={{ marginBottom: '1rem' }}>
        <SectionTitle style={{ margin: 0 }}>Tasks</SectionTitle>
        <ButtonGroup>
          <Button 
            variant={filter === 'all' ? 'primary' : 'secondary'}
            onClick={() => setFilter('all')}
          >
            All
          </Button>
          <Button 
            variant={filter === 'pending' ? 'primary' : 'secondary'}
            onClick={() => setFilter('pending')}
          >
            Pending
          </Button>
          <Button 
            variant={filter === 'in-progress' ? 'primary' : 'secondary'}
            onClick={() => setFilter('in-progress')}
          >
            In Progress
          </Button>
          <Button 
            variant={filter === 'completed' ? 'primary' : 'secondary'}
            onClick={() => setFilter('completed')}
          >
            Completed
          </Button>
        </ButtonGroup>
      </FlexBetween>

      {/* Task List */}
      <TaskList>
        {filteredTasks.length === 0 ? (
          <Card>
            <p>No tasks found for the selected filter.</p>
          </Card>
        ) : (
          filteredTasks.map(task => (
            <TaskItem key={task.id}>
              <TaskHeader>
                <TaskTitle>{task.title}</TaskTitle>
                <TaskStatus status={task.status}>
                  {task.status.replace('-', ' ')}
                </TaskStatus>
              </TaskHeader>
              <TaskDescription>{task.description}</TaskDescription>
              <TaskMeta>
                <span>Assigned to: {task.assignee}</span>
                <span>Due: {new Date(task.dueDate).toLocaleDateString()}</span>
                <span>Priority: {task.priority}</span>
              </TaskMeta>
            </TaskItem>
          ))
        )}
      </TaskList>
    </div>
  );
};

export default ProjectDetails;