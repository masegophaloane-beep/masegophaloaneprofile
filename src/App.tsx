import { BrowserRouter as Router, Routes, Route, Link } from 'react-router-dom';
import LandingPage from './components/LandingPage';
import ProjectPage from './components/ProjectPage';
import Project1Page from './components/Project1Page';
import Project2Page from './components/Project2Page';
import Project3Page from './components/Project3Page';

export default function App() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<LandingPage />} />
        <Route path="/project" element={<ProjectPage />} />
        <Route path="/project-1" element={<Project1Page />} />
        <Route path="/project-2" element={<Project2Page />} />
        <Route path="/project-3" element={<Project3Page />} />
      </Routes>
    </Router>
  );
}
