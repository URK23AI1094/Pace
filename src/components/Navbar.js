import React from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import { NavContainer, NavWrapper, NavBrand, NavLinks, NavLink } from '../styles';

/**
 * Navigation Component
 * 
 * Features:
 * - Uses React Router's useNavigate for programmatic navigation
 * - useLocation to highlight active page
 * - Responsive design with styled-components
 * - Clean, modern UI with hover effects
 */
const Navbar = () => {
  const navigate = useNavigate();
  const location = useLocation();

  // Navigation handler using useNavigate hook
  const handleNavigation = (path) => {
    navigate(path);
  };

  // Check if current path matches to highlight active link
  const isActive = (path) => {
    if (path === '/' && location.pathname === '/') return true;
    if (path !== '/' && location.pathname.startsWith(path)) return true;
    return false;
  };

  return (
    <NavContainer>
      <NavWrapper>
        {/* Brand/Logo */}
        <NavBrand>
          StudentPM
        </NavBrand>

        {/* Navigation Links */}
        <NavLinks>
          <NavLink
            onClick={() => handleNavigation('/')}
            className={isActive('/') ? 'active' : ''}
          >
            Dashboard
          </NavLink>

          <NavLink
            onClick={() => handleNavigation('/tasks')}
            className={isActive('/tasks') ? 'active' : ''}
          >
            Tasks
          </NavLink>

          <NavLink
            onClick={() => handleNavigation('/project/1')}
            className={isActive('/project') ? 'active' : ''}
          >
            Projects
          </NavLink>
        </NavLinks>
      </NavWrapper>
    </NavContainer>
  );
};

export default Navbar;