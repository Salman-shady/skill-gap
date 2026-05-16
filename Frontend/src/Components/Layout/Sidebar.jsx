import { NavLink } from 'react-router-dom';

const Sidebar = () => {
  return (
    <aside className="sidebar">
      <div className="sidebar-logo">
        Skill Gap
      </div>
      <nav className="sidebar-nav">
        <NavLink to="/dashboard" className="sidebar-item">
          📊 Dashboard
        </NavLink>
        <NavLink to="/dashboard/tasks" className="sidebar-item">
          ✅ Tasks
        </NavLink>
        <NavLink to="/dashboard/assignments" className="sidebar-item">
          📝 Assignments
        </NavLink>
        <NavLink to="/dashboard/media" className="sidebar-item">
          🎥 Media
        </NavLink>
        <NavLink to="/dashboard/resume" className="sidebar-item">
          📄 Resume
        </NavLink>
      </nav>
    </aside>
  );
};

export default Sidebar;
