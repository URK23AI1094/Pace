import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Navbar from './components/Navbar';
import Dashboard from './pages/Dashboard';
import ProjectDetails from './pages/ProjectDetails';
import Tasks from './pages/Tasks';
import { AppLayout, MainContent, Container } from './styles';

/**
 * Main App Component
 * 
 * This component sets up the main application structure with:
 * - React Router v6 for client-side routing
 * - Global layout with Navbar and main content area
 * - Route definitions for all main pages
 * - Styled components for consistent theming
 */
function App() {
  return (
    <Router>
      <AppLayout>
        {/* Navigation bar - appears on all pages */}
        <Navbar />
        
        {/* Main content area with routing */}
        <MainContent>
          <Container>
            <Routes>
              {/* Dashboard Route - Shows productivity overview and charts */}
              <Route 
                path="/" 
                element={<Dashboard />} 
              />
              
              {/* Dynamic Project Details Route - Shows specific project info */}
              <Route 
                path="/project/:id" 
                element={<ProjectDetails />} 
              />
              
              {/* Tasks Management Route - Shows task list and management */}
              <Route 
                path="/tasks" 
                element={<Tasks />} 
              />
              
              {/* Catch-all route - Redirects to dashboard */}
              <Route 
                path="*" 
                element={<Dashboard />} 
              />
            </Routes>
          </Container>
        </MainContent>
      </AppLayout>
    </Router>
  );
}

export default App;
