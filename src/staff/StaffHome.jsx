import { Link } from 'react-router-dom';
import { useStaffAuth } from './staffAuthContext';

const StaffHome = () => {
  const { user } = useStaffAuth();

  return (
    <section className="staffCard">
      <p className="staffCard__eyebrow">Signed in</p>
      <h1>Staff area</h1>
      <p className="staffCard__lead">
        You are signed in as {user.email} ({user.role}). Calendar, bookings, drivers, and export are
        added in later tasks.
      </p>
      {user.role === 'owner' ? (
        <p>
          <Link className="staffButton" to="/staff/accounts">
            Manage staff accounts
          </Link>
        </p>
      ) : (
        <p>Ask the owner if you need another staff login.</p>
      )}
    </section>
  );
};

export default StaffHome;
