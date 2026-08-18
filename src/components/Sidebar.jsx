import { NavLink } from 'react-router-dom';
import { BarChart3, Home, Settings, User, FileText } from 'lucide-react';

const menuItems = [
  { label: 'Dashboard', path: '/app/dashboard', icon: Home },
  { label: 'Profile', path: '/app/profile', icon: User },
  { label: 'Reports', path: '/app/reports', icon: FileText },
  { label: 'Settings', path: '/app/settings', icon: Settings },
  { label: 'Use Effect', path: '/use-effect', icon: FileText },
  { label: 'Use State', path: '/use-state', icon: BarChart3 },
];

function Sidebar() {
  return (
    <aside className="sidebar">
      <div className="sidebar-logo">
        <BarChart3 size={30} />
        <div>
          <h2>AdminPro</h2>
          <p>React Dashboard</p>
        </div>
      </div>

      <nav className="sidebar-menu">
        {menuItems.map((item) => {
          const Icon = item.icon;
          return (
            <NavLink
              key={item.path}
              to={item.path}
              className={({ isActive }) =>
                isActive ? 'menu-link active' : 'menu-link'
              }
            >
              <Icon size={19} />
              {item.label}
            </NavLink>
          );
        })}
      </nav>
    </aside>
  );
}

export default Sidebar;
