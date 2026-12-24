import { Link, Outlet, useLocation, useNavigate } from 'react-router-dom';
import { useStaffAuth } from './staffAuthContext';

const StaffShell = () => {
  const { user, logout } = useStaffAuth();
  const navigate = useNavigate();
  const location = useLocation();
  const calendarWide = Boolean(user) && (location.pathname === '/staff' || location.pathname === '/staff/');

  const handleLogout = async () => {
    await logout();
    navigate('/staff/login', { replace: true });
  };

  return (
    <div className={`staffApp${calendarWide ? ' staffApp--calendar' : ''}`}>
      <a className="skip-link" href="#staff-main">
        Skip to content
      </a>
      <header className="staffHeader">
        <div className="staffHeader__inner">
          <Link className="staffHeader__brand" to={user ? '/staff' : '/staff/login'}>
            Staff
          </Link>
          {user ? (
            <div className="staffHeader__session">
              <p className="staffHeader__who">
                {user.email}
                <span>{user.role}</span>
              </p>
              <Link className="staffHeader__link" to="/staff">
                Calendar
              </Link>
              <Link className="staffHeader__link" to="/staff/drivers">
                Drivers
              </Link>
              {user.role === 'owner' ? (
                <Link className="staffHeader__link" to="/staff/accounts">
                  Staff accounts
                </Link>
              ) : null}
              <button className="staffButton staffButton--ghost" type="button" onClick={handleLogout}>
                Log out
              </button>
            </div>
          ) : null}
        </div>
      </header>
      <main className={`staffMain${calendarWide ? ' staffMain--calendar' : ''}`} id="staff-main">
        <Outlet />
      </main>
    </div>
  );
};

export default StaffShell;
