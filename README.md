# Student Project Management Portal

A comprehensive React.js frontend application for managing student projects, tasks, and productivity tracking. Built with modern React patterns including functional components, hooks, and React Router v6.

## 🚀 Features

### **Dashboard**
- **Productivity Overview**: Real-time statistics showing total projects, completed tasks, and work hours
- **Weekly Productivity Chart**: Interactive bar chart built with Chart.js showing daily productivity metrics
- **Recent Activity**: Live feed of latest project updates and task completions

### **Project Management**
- **Dynamic Project Details**: Individual project pages with routing (`/project/:id`)
- **Progress Tracking**: Visual progress bars and completion percentages
- **Team Management**: View team members, budgets, and client information
- **Task Overview**: Filter and manage tasks within each project

### **Task Management**
- **Comprehensive Task CRUD**: Create, read, update, and delete tasks
- **Advanced Filtering**: Filter by status, priority, assignee, and project
- **Smart Search**: Search across task titles, descriptions, and metadata
- **Status Management**: Drag-and-drop style status updates
- **Priority System**: High, medium, and low priority task classification

### **Technical Features**
- **React Router v6**: Client-side routing with `useNavigate` and dynamic routes
- **React Hooks**: Extensive use of `useState`, `useEffect`, and `useMemo`
- **Styled Components**: CSS-in-JS with responsive design
- **Chart.js Integration**: Beautiful data visualizations with `react-chartjs-2`
- **Performance Optimization**: Memoized components and calculated values

## 🛠️ Technology Stack

- **Framework**: React.js 19.2.0 (functional components + hooks)
- **Routing**: React Router v6 (`react-router-dom`)
- **Styling**: Styled Components (CSS-in-JS)
- **Charts**: Chart.js with `react-chartjs-2`
- **Build Tool**: Create React App (Webpack + Babel)
- **State Management**: React Hooks (`useState`, `useEffect`, `useMemo`)

## 📁 Project Structure

```
pace-frontend/
│
├── src/
│   ├── components/
│   │   └── Navbar.js          # Navigation with useNavigate
│   │
│   ├── pages/
│   │   ├── Dashboard.js       # Main dashboard with charts
│   │   ├── ProjectDetails.js  # Dynamic project page
│   │   └── Tasks.js           # Task management interface
│   │
│   ├── App.js                 # Main app with routing
│   ├── index.js              # React 18 entry point
│   └── styles.js             # Styled components theme
│
├── public/
│   ├── index.html
│   └── manifest.json
│
├── package.json
└── README.md
```

## ⚡ Quick Start

### Prerequisites
- Node.js 16+ and npm
- Modern web browser

### Installation

1. **Navigate to project directory**:
   ```bash
   cd pace-frontend
   ```

2. **Install dependencies**:
   ```bash
   npm install react-router-dom chart.js react-chartjs-2 styled-components
   ```

3. **Start development server**:
   ```bash
   npm start
   ```

4. **Open your browser**:
   Navigate to [http://localhost:3000](http://localhost:3000)

## 🔧 Available Scripts

### `npm start`
Runs the app in development mode with hot reloading.
- Opens [http://localhost:3000](http://localhost:3000)
- Automatically reloads on file changes
- Shows lint errors in console

### `npm run build`
Creates optimized production build in `build/` folder.
- Minifies and optimizes all assets
- Adds cache-busting hashes to filenames
- Ready for deployment

### `npm test`
Launches interactive test runner.
- Runs tests in watch mode
- Shows coverage reports

## 🧭 Navigation & Routing

The application uses React Router v6 for client-side navigation:

- **`/`** → Dashboard (productivity overview + charts)
- **`/project/:id`** → Project Details (dynamic routing)
- **`/tasks`** → Task Management (CRUD operations)

### Example Navigation Usage:
```javascript
import { useNavigate } from 'react-router-dom';

const navigate = useNavigate();
navigate('/project/1'); // Navigate to project with ID 1
```

## 📊 Dashboard Features

### Statistics Cards
- Real-time project and task counters
- Color-coded status indicators
- Responsive grid layout

### Weekly Productivity Chart
```javascript
// Chart.js integration with react-chartjs-2
import { Bar } from 'react-chartjs-2';

const chartData = {
  labels: ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'],
  datasets: [{
    label: 'Hours Worked',
    data: [8, 6, 9, 7, 8, 4, 2],
    backgroundColor: 'rgba(37, 99, 235, 0.8)'
  }]
};
```

## 🎨 Styling & Theming

The app uses styled-components for CSS-in-JS styling:

```javascript
// Example styled component
import styled from 'styled-components';

export const Card = styled.div`
  background-color: #ffffff;
  border-radius: 0.5rem;
  box-shadow: 0 1px 3px rgba(0, 0, 0, 0.1);
  padding: 1.5rem;
`;
```

### Theme Colors
- **Primary**: `#2563eb` (Blue)
- **Success**: `#10b981` (Green)
- **Warning**: `#f59e0b` (Amber)
- **Danger**: `#ef4444` (Red)

## 🔗 React Hooks Implementation

### State Management with useState
```javascript
const [tasks, setTasks] = useState([]);
const [loading, setLoading] = useState(true);
const [filter, setFilter] = useState('all');
```

### Side Effects with useEffect
```javascript
useEffect(() => {
  const fetchData = async () => {
    // API calls and data fetching
  };
  fetchData();
}, []); // Empty dependency array - runs once on mount
```

### Performance Optimization with useMemo
```javascript
const filteredTasks = useMemo(() => {
  return tasks.filter(task => task.status === filter);
}, [tasks, filter]); // Recalculates only when dependencies change
```

## 📱 Responsive Design

The application is fully responsive with:
- **Mobile-first design approach**
- **Flexible grid layouts**
- **Responsive navigation**
- **Touch-friendly interfaces**

### Breakpoints:
- Mobile: `< 768px`
- Tablet: `768px - 1024px`
- Desktop: `> 1024px`

## 🚧 Development Notes

### Adding New Pages
1. Create component in `src/pages/`
2. Add route in `App.js`
3. Update navigation in `Navbar.js`

### Adding New Components
1. Create in `src/components/`
2. Import and use styled components from `styles.js`
3. Follow React hooks patterns

### State Management Best Practices
- Use `useState` for local component state
- Use `useEffect` for side effects and API calls
- Use `useMemo` for expensive calculations
- Keep state as close to where it's used as possible

## 🔮 Future Enhancements

- **Backend Integration**: Connect to real API endpoints
- **Authentication**: User login and role-based access
- **Real-time Updates**: WebSocket integration
- **Offline Support**: PWA capabilities
- **Testing**: Unit and integration tests
- **State Management**: Redux or Zustand for complex state

## 🐛 Troubleshooting

### Common Issues

**Dependencies not installing:**
```bash
npm cache clean --force
npm install
```

**Port 3000 already in use:**
```bash
npx kill-port 3000
npm start
```

**Chart.js not rendering:**
- Ensure Chart.js components are registered
- Check that data format matches expected structure

## 📄 License

This project is created for educational purposes and demonstration of React.js best practices.

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Submit a pull request

---

**Built with ❤️ using React.js, Chart.js, and Styled Components**

### Code Splitting

This section has moved here: [https://facebook.github.io/create-react-app/docs/code-splitting](https://facebook.github.io/create-react-app/docs/code-splitting)

### Analyzing the Bundle Size

This section has moved here: [https://facebook.github.io/create-react-app/docs/analyzing-the-bundle-size](https://facebook.github.io/create-react-app/docs/analyzing-the-bundle-size)

### Making a Progressive Web App

This section has moved here: [https://facebook.github.io/create-react-app/docs/making-a-progressive-web-app](https://facebook.github.io/create-react-app/docs/making-a-progressive-web-app)

### Advanced Configuration

This section has moved here: [https://facebook.github.io/create-react-app/docs/advanced-configuration](https://facebook.github.io/create-react-app/docs/advanced-configuration)

### Deployment

This section has moved here: [https://facebook.github.io/create-react-app/docs/deployment](https://facebook.github.io/create-react-app/docs/deployment)

### `npm run build` fails to minify

This section has moved here: [https://facebook.github.io/create-react-app/docs/troubleshooting#npm-run-build-fails-to-minify](https://facebook.github.io/create-react-app/docs/troubleshooting#npm-run-build-fails-to-minify)
"# Pace" 
"# Pace" 
