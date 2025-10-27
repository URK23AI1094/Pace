import React, { useState, useEffect, useMemo } from 'react';
import { useNavigate } from 'react-router-dom';
import {
  PageTitle,
  SectionTitle,
  Card,
  CardTitle,
  TaskList,
  TaskItem,
  TaskHeader,
  TaskTitle,
  TaskStatus,
  TaskDescription,
  TaskMeta,
  Button,
  ButtonGroup,
  Input,
  Select,
  FormGroup,
  Label,
  TextArea,
  FlexBetween,
  ProjectGrid
} from '../styles';

/**
 * Tasks Component
 * 
 * Features:
 * - Comprehensive task management with useState
 * - Task creation, editing, and status updates
 * - Filtering and sorting with useMemo
 * - Search functionality
 * - Form handling for new tasks
 * - Local state persistence simulation
 */
const Tasks = () => {
  const navigate = useNavigate();

  // State management with multiple useState hooks
  const [tasks, setTasks] = useState([]);
  const [loading, setLoading] = useState(true);
  const [filter, setFilter] = useState('all');
  const [sortBy, setSortBy] = useState('dueDate');
  const [searchTerm, setSearchTerm] = useState('');
  const [showNewTaskForm, setShowNewTaskForm] = useState(false);
  
  // New task form state
  const [newTask, setNewTask] = useState({
    title: '',
    description: '',
    assignee: '',
    dueDate: '',
    priority: 'medium',
    project: '',
    status: 'pending'
  });

  // Load tasks on component mount
  useEffect(() => {
    const loadTasks = async () => {
      try {
        setLoading(true);
        
        // Simulate API call
        await new Promise(resolve => setTimeout(resolve, 1000));
        
        // Mock tasks data
        const mockTasks = [
          {
            id: 1,
            title: 'Setup React Environment',
            description: 'Initialize React project with necessary dependencies and configure build tools',
            status: 'completed',
            assignee: 'John Doe',
            dueDate: '2024-01-20',
            priority: 'high',
            project: 'Web Dashboard Development',
            projectId: 1,
            createdAt: '2024-01-15'
          },
          {
            id: 2,
            title: 'Design Database Schema',
            description: 'Create and optimize database structure for the application with proper relationships',
            status: 'completed',
            assignee: 'Jane Smith',
            dueDate: '2024-01-25',
            priority: 'high',
            project: 'Web Dashboard Development',
            projectId: 1,
            createdAt: '2024-01-16'
          },
          {
            id: 3,
            title: 'Implement User Authentication',
            description: 'Build secure login/logout functionality with JWT tokens and password encryption',
            status: 'in-progress',
            assignee: 'Mike Johnson',
            dueDate: '2024-02-10',
            priority: 'high',
            project: 'Web Dashboard Development',
            projectId: 1,
            createdAt: '2024-01-18'
          },
          {
            id: 4,
            title: 'Create Dashboard Components',
            description: 'Build reusable dashboard components including charts, tables, and data visualizations',
            status: 'in-progress',
            assignee: 'John Doe',
            dueDate: '2024-02-20',
            priority: 'medium',
            project: 'Web Dashboard Development',
            projectId: 1,
            createdAt: '2024-01-20'
          },
          {
            id: 5,
            title: 'Setup React Native Environment',
            description: 'Configure development environment for React Native with Android and iOS simulators',
            status: 'completed',
            assignee: 'Sarah Wilson',
            dueDate: '2024-02-05',
            priority: 'high',
            project: 'Mobile App Development',
            projectId: 2,
            createdAt: '2024-02-01'
          },
          {
            id: 6,
            title: 'Design App Architecture',
            description: 'Plan component structure, navigation flow, and state management for mobile app',
            status: 'in-progress',
            assignee: 'Tom Brown',
            dueDate: '2024-02-15',
            priority: 'high',
            project: 'Mobile App Development',
            projectId: 2,
            createdAt: '2024-02-03'
          },
          {
            id: 7,
            title: 'API Documentation',
            description: 'Document all API endpoints with usage examples and response formats',
            status: 'pending',
            assignee: 'Jane Smith',
            dueDate: '2024-03-01',
            priority: 'low',
            project: 'Web Dashboard Development',
            projectId: 1,
            createdAt: '2024-02-10'
          },
          {
            id: 8,
            title: 'Performance Testing',
            description: 'Conduct comprehensive performance testing and optimization',
            status: 'pending',
            assignee: 'Mike Johnson',
            dueDate: '2024-03-15',
            priority: 'medium',
            project: 'Web Dashboard Development',
            projectId: 1,
            createdAt: '2024-02-12'
          }
        ];
        
        setTasks(mockTasks);
        setLoading(false);
      } catch (error) {
        console.error('Error loading tasks:', error);
        setLoading(false);
      }
    };

    loadTasks();
  }, []);

  // Memoized filtered and sorted tasks for performance
  const filteredAndSortedTasks = useMemo(() => {
    let result = tasks;

    // Apply status filter
    if (filter !== 'all') {
      result = result.filter(task => task.status === filter);
    }

    // Apply search filter
    if (searchTerm) {
      result = result.filter(task => 
        task.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
        task.description.toLowerCase().includes(searchTerm.toLowerCase()) ||
        task.assignee.toLowerCase().includes(searchTerm.toLowerCase()) ||
        task.project.toLowerCase().includes(searchTerm.toLowerCase())
      );
    }

    // Apply sorting
    result.sort((a, b) => {
      switch (sortBy) {
        case 'dueDate':
          return new Date(a.dueDate) - new Date(b.dueDate);
        case 'priority':
          const priorityOrder = { high: 3, medium: 2, low: 1 };
          return priorityOrder[b.priority] - priorityOrder[a.priority];
        case 'status':
          return a.status.localeCompare(b.status);
        case 'title':
          return a.title.localeCompare(b.title);
        default:
          return 0;
      }
    });

    return result;
  }, [tasks, filter, searchTerm, sortBy]);

  // Memoized task statistics
  const taskStats = useMemo(() => {
    const total = tasks.length;
    const completed = tasks.filter(task => task.status === 'completed').length;
    const inProgress = tasks.filter(task => task.status === 'in-progress').length;
    const pending = tasks.filter(task => task.status === 'pending').length;
    const overdue = tasks.filter(task => 
      task.status !== 'completed' && new Date(task.dueDate) < new Date()
    ).length;
    
    return { total, completed, inProgress, pending, overdue };
  }, [tasks]);

  // Handle new task form submission
  const handleCreateTask = (e) => {
    e.preventDefault();
    
    if (!newTask.title.trim()) {
      alert('Please enter a task title');
      return;
    }

    const taskToAdd = {
      ...newTask,
      id: Date.now(), // Simple ID generation for demo
      createdAt: new Date().toISOString().split('T')[0]
    };

    setTasks(prevTasks => [...prevTasks, taskToAdd]);
    
    // Reset form
    setNewTask({
      title: '',
      description: '',
      assignee: '',
      dueDate: '',
      priority: 'medium',
      project: '',
      status: 'pending'
    });
    
    setShowNewTaskForm(false);
  };

  // Handle task status update
  const updateTaskStatus = (taskId, newStatus) => {
    setTasks(prevTasks => 
      prevTasks.map(task => 
        task.id === taskId ? { ...task, status: newStatus } : task
      )
    );
  };

  // Handle task deletion
  const deleteTask = (taskId) => {
    if (window.confirm('Are you sure you want to delete this task?')) {
      setTasks(prevTasks => prevTasks.filter(task => task.id !== taskId));
    }
  };

  // Navigate to project details
  const navigateToProject = (projectId) => {
    navigate(`/project/${projectId}`);
  };

  if (loading) {
    return (
      <div>
        <PageTitle>Tasks</PageTitle>
        <p>Loading tasks...</p>
      </div>
    );
  }

  return (
    <div>
      <FlexBetween style={{ marginBottom: '2rem' }}>
        <PageTitle>Task Management</PageTitle>
        <Button onClick={() => setShowNewTaskForm(!showNewTaskForm)}>
          {showNewTaskForm ? 'Cancel' : 'Add New Task'}
        </Button>
      </FlexBetween>

      {/* Task Statistics */}
      <SectionTitle>Overview</SectionTitle>
      <ProjectGrid style={{ marginBottom: '2rem' }}>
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
        <Card style={{ textAlign: 'center', padding: '1rem' }}>
          <div style={{ fontSize: '2rem', fontWeight: 'bold', color: '#ef4444' }}>{taskStats.overdue}</div>
          <div style={{ color: '#64748b', fontSize: '0.875rem' }}>OVERDUE</div>
        </Card>
      </ProjectGrid>

      {/* New Task Form */}
      {showNewTaskForm && (
        <Card style={{ marginBottom: '2rem' }}>
          <CardTitle>Create New Task</CardTitle>
          <form onSubmit={handleCreateTask}>
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))', gap: '1rem' }}>
              <FormGroup>
                <Label>Task Title *</Label>
                <Input
                  type="text"
                  value={newTask.title}
                  onChange={(e) => setNewTask({...newTask, title: e.target.value})}
                  placeholder="Enter task title"
                  required
                />
              </FormGroup>

              <FormGroup>
                <Label>Assignee</Label>
                <Input
                  type="text"
                  value={newTask.assignee}
                  onChange={(e) => setNewTask({...newTask, assignee: e.target.value})}
                  placeholder="Enter assignee name"
                />
              </FormGroup>

              <FormGroup>
                <Label>Due Date</Label>
                <Input
                  type="date"
                  value={newTask.dueDate}
                  onChange={(e) => setNewTask({...newTask, dueDate: e.target.value})}
                />
              </FormGroup>

              <FormGroup>
                <Label>Priority</Label>
                <Select
                  value={newTask.priority}
                  onChange={(e) => setNewTask({...newTask, priority: e.target.value})}
                >
                  <option value="low">Low</option>
                  <option value="medium">Medium</option>
                  <option value="high">High</option>
                </Select>
              </FormGroup>

              <FormGroup>
                <Label>Project</Label>
                <Input
                  type="text"
                  value={newTask.project}
                  onChange={(e) => setNewTask({...newTask, project: e.target.value})}
                  placeholder="Enter project name"
                />
              </FormGroup>

              <FormGroup>
                <Label>Status</Label>
                <Select
                  value={newTask.status}
                  onChange={(e) => setNewTask({...newTask, status: e.target.value})}
                >
                  <option value="pending">Pending</option>
                  <option value="in-progress">In Progress</option>
                  <option value="completed">Completed</option>
                </Select>
              </FormGroup>
            </div>

            <FormGroup>
              <Label>Description</Label>
              <TextArea
                value={newTask.description}
                onChange={(e) => setNewTask({...newTask, description: e.target.value})}
                placeholder="Enter task description"
              />
            </FormGroup>

            <ButtonGroup>
              <Button type="submit">Create Task</Button>
              <Button 
                type="button" 
                variant="secondary" 
                onClick={() => setShowNewTaskForm(false)}
              >
                Cancel
              </Button>
            </ButtonGroup>
          </form>
        </Card>
      )}

      {/* Filters and Search */}
      <Card style={{ marginBottom: '2rem' }}>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: '1rem', alignItems: 'end' }}>
          <FormGroup>
            <Label>Search Tasks</Label>
            <Input
              type="text"
              placeholder="Search by title, description, assignee..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
            />
          </FormGroup>

          <FormGroup>
            <Label>Filter by Status</Label>
            <Select value={filter} onChange={(e) => setFilter(e.target.value)}>
              <option value="all">All Tasks</option>
              <option value="pending">Pending</option>
              <option value="in-progress">In Progress</option>
              <option value="completed">Completed</option>
            </Select>
          </FormGroup>

          <FormGroup>
            <Label>Sort by</Label>
            <Select value={sortBy} onChange={(e) => setSortBy(e.target.value)}>
              <option value="dueDate">Due Date</option>
              <option value="priority">Priority</option>
              <option value="status">Status</option>
              <option value="title">Title</option>
            </Select>
          </FormGroup>
        </div>
      </Card>

      {/* Task List */}
      <SectionTitle>
        Tasks ({filteredAndSortedTasks.length} of {tasks.length})
      </SectionTitle>
      
      <TaskList>
        {filteredAndSortedTasks.length === 0 ? (
          <Card>
            <p>No tasks found matching your criteria.</p>
          </Card>
        ) : (
          filteredAndSortedTasks.map(task => (
            <TaskItem key={task.id}>
              <TaskHeader>
                <TaskTitle>{task.title}</TaskTitle>
                <div style={{ display: 'flex', gap: '0.5rem', alignItems: 'center' }}>
                  <TaskStatus status={task.status}>
                    {task.status.replace('-', ' ')}
                  </TaskStatus>
                  <Select
                    value={task.status}
                    onChange={(e) => updateTaskStatus(task.id, e.target.value)}
                    style={{ width: 'auto', padding: '0.25rem', fontSize: '0.875rem' }}
                  >
                    <option value="pending">Pending</option>
                    <option value="in-progress">In Progress</option>
                    <option value="completed">Completed</option>
                  </Select>
                </div>
              </TaskHeader>
              
              <TaskDescription>{task.description}</TaskDescription>
              
              <TaskMeta>
                <span>
                  <strong>Project:</strong> 
                  <button
                    style={{ 
                      background: 'none', 
                      border: 'none', 
                      color: '#2563eb', 
                      textDecoration: 'underline',
                      cursor: 'pointer',
                      padding: 0,
                      marginLeft: '0.25rem'
                    }}
                    onClick={() => navigateToProject(task.projectId)}
                  >
                    {task.project}
                  </button>
                </span>
                <span><strong>Assignee:</strong> {task.assignee}</span>
                <span><strong>Due:</strong> {new Date(task.dueDate).toLocaleDateString()}</span>
                <span><strong>Priority:</strong> {task.priority}</span>
              </TaskMeta>
              
              <div style={{ marginTop: '1rem', display: 'flex', gap: '0.5rem' }}>
                <Button 
                  variant="danger" 
                  onClick={() => deleteTask(task.id)}
                  style={{ fontSize: '0.875rem', padding: '0.5rem 1rem' }}
                >
                  Delete
                </Button>
              </div>
            </TaskItem>
          ))
        )}
      </TaskList>
    </div>
  );
};

export default Tasks;