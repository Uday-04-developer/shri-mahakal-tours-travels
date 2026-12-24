import { Navigate, Route, Routes } from 'react-router-dom';
import { StaffAuthProvider } from './StaffAuth';
import { useStaffAuth } from './staffAuthContext';
import StaffAccounts from './StaffAccounts';
import StaffDrivers from './StaffDrivers';
import StaffHome from './StaffHome';
import StaffLogin from './StaffLogin';
import StaffRecords from './StaffRecords';
import StaffSetup from './StaffSetup';
import StaffShell from './StaffShell';
import './staff.css';

const RequireStaff = ({ children }) => {
  const { user, ready } = useStaffAuth();
  if (!ready) return <p className="staffPage__status">Checking session…</p>;
  if (!user) return <Navigate to="/staff/login" replace />;
  return children;
};

const RequireOwner = ({ children }) => {
  const { user, ready } = useStaffAuth();
  if (!ready) return <p className="staffPage__status">Checking session…</p>;
  if (!user) return <Navigate to="/staff/login" replace />;
  if (user.role !== 'owner') {
    return (
      <section className="staffCard">
        <h1>Owner access required</h1>
        <p>Only the owner can add or remove staff accounts.</p>
      </section>
    );
  }
  return children;
};

const StaffApp = () => (
  <StaffAuthProvider>
    <Routes>
      <Route element={<StaffShell />}>
        <Route path="login" element={<StaffLogin />} />
        <Route path="setup" element={<StaffSetup />} />
        <Route
          index
          element={
            <RequireStaff>
              <StaffHome />
            </RequireStaff>
          }
        />
        <Route
          path="drivers"
          element={
            <RequireStaff>
              <StaffDrivers />
            </RequireStaff>
          }
        />
        <Route
          path="records"
          element={
            <RequireStaff>
              <StaffRecords />
            </RequireStaff>
          }
        />
        <Route
          path="accounts"
          element={
            <RequireOwner>
              <StaffAccounts />
            </RequireOwner>
          }
        />
        <Route path="*" element={<Navigate to="/staff" replace />} />
      </Route>
    </Routes>
  </StaffAuthProvider>
);

export default StaffApp;
