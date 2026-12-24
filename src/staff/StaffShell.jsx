import { Link, Outlet, useNavigate } from 'react-router-dom';
import { useStaffAuth } from './staffAuthContext';

const StaffShell = () => {
  const { user, logout } = useStaffAuth();
  const navigate = useNavigate();

  const handleLogout = async () => {
    await logout();
    navigate('/staff/login', { replace: true });
  };

  return (
    <div className="staffApp">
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
      <main className="staffMain" id="staff-main">
        <Outlet />
      </main>
    </div>
  );
};

export default StaffShell;
