import { FiGrid, FiShield, FiFileText, FiAlertCircle } from 'react-icons/fi';
import { useLocation, useNavigate } from 'react-router-dom';
import logo from '../assets/logo.png';

// Compliance Officer Navigation Items
const navItems = [
  {
    id: 'dashboard',
    label: 'Dashboard',
    icon: <FiGrid size={20} />,
    path: '/dashboard',
  },
  {
    id: 'governance',
    label: 'Governance & Policy',
    icon: <FiShield size={20} />,
    path: '/governance',
  },
  {
    id: 'audit',
    label: 'Audit Logs',
    icon: <FiFileText size={20} />,
    path: '/audit-logs',
  },
  {
    id: 'violations',
    label: 'Violations',
    icon: <FiAlertCircle size={20} />,
    path: '/violations',
  },
];

function Sidebar({ isOpen = true, onClose }) {
  const location = useLocation();
  const navigate = useNavigate();

  const handleNavigation = (path) => {
    navigate(path);
    if (window.innerWidth < 768) {
      onClose();
    }
  };

  return (
    <>
      {/* Mobile overlay */}
      {isOpen && (
        <div
          className="sidebar-overlay"
          onClick={onClose}
          aria-hidden="true"
        />
      )}

      <aside className={`sidebar ${isOpen ? 'sidebar-open' : 'sidebar-closed'}`}>
        {/* Logo Section */}
        <div className="sidebar-logo">
          <img src={logo} alt="DataVista" className="h-14 w-auto" />
        </div>

        {/* Navigation */}
        <nav className="sidebar-nav">
          <ul className="space-y-3">
            {navItems.map((item) => {
              const isActive = location.pathname === item.path;

              return (
                <li key={item.id}>
                  <button
                    onClick={() => handleNavigation(item.path)}
                    className={`sidebar-nav-item w-full ${isActive ? 'active' : ''
                      }`}
                    title={item.label}
                    aria-current={isActive ? 'page' : undefined}
                  >
                    {item.icon}
                    <span className="sidebar-label">{item.label}</span>
                  </button>
                </li>
              );
            })}
          </ul>
        </nav>
      </aside>
    </>
  );
}

export default Sidebar;
