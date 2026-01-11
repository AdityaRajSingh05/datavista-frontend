import { FiSearch } from 'react-icons/fi';
import { useNavigate } from 'react-router-dom';

function Header({ searchValue = '', onSearchChange, searchPlaceholder = 'Search...' }) {
  const navigate = useNavigate();
  const userEmail = localStorage.getItem('userEmail') || 'User';
  const userRole = localStorage.getItem('userRole') || 'Role';

  const handleLogout = () => {
    // Clear authentication
    localStorage.removeItem('isAuthenticated');
    localStorage.removeItem('userRole');
    localStorage.removeItem('userEmail');

    // Redirect to login
    navigate('/login');
  };

  return (
    <header className="flex w-full items-center justify-between gap-2 sm:gap-4 py-3 sm:py-4 px-4 sm:px-6 bg-background">
      {/* Search */}
      <div className="flex flex-1 min-w-0 max-w-2xl border border-input rounded-md relative">
        <FiSearch
          className="absolute left-3 sm:left-4 top-1/2 -translate-y-1/2 text-muted-foreground flex-shrink-0"
          size={18}
        />
        <input
          type="text"
          placeholder={searchPlaceholder}
          value={searchValue}
          onChange={onSearchChange}
          onKeyDown={(e) => {
            if (e.key === 'Enter') {
              e.preventDefault();
            }
          }}
          className="search-input"
        />
      </div>

      {/* User Info & Logout */}
      <div className="flex items-center gap-2 sm:gap-3 flex-shrink-0">
        <div className="text-right hidden sm:block">
          <p className="text-sm font-medium text-foreground whitespace-nowrap">{userEmail}</p>
          <p className="text-xs text-muted-foreground capitalize whitespace-nowrap">{userRole.replace('-', ' ')}</p>
        </div>
        <button
          onClick={handleLogout}
          className="logout-btn"
          aria-label="Logout"
        >
          Logout
        </button>
      </div>
    </header>
  );
};

export default Header;
