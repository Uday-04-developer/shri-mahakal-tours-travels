import { useEffect, useState } from 'react';
import { Link, Navigate, useNavigate } from 'react-router-dom';
import { staffApi } from './api';
import { useStaffAuth } from './staffAuthContext';

const StaffLogin = () => {
  const { user, ready, setUser } = useStaffAuth();
  const navigate = useNavigate();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [needsSetup, setNeedsSetup] = useState(false);
  const [error, setError] = useState('');
  const [submitting, setSubmitting] = useState(false);

  useEffect(() => {
    let cancelled = false;
    staffApi
      .setupStatus()
      .then((data) => {
        if (!cancelled) setNeedsSetup(Boolean(data.needsSetup));
      })
      .catch(() => {
        if (!cancelled) setNeedsSetup(false);
      });
    return () => {
      cancelled = true;
    };
  }, []);

  if (ready && user) return <Navigate to="/staff" replace />;

  const handleSubmit = async (event) => {
    event.preventDefault();
    setError('');
    setSubmitting(true);
    try {
      const data = await staffApi.login(email, password);
      setUser(data.user);
      navigate('/staff', { replace: true });
    } catch (err) {
      setError(err.message || 'Could not sign in');
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <section className="staffCard">
      <p className="staffCard__eyebrow">Private staff area</p>
      <h1>Staff login</h1>
      <p className="staffCard__lead">Sign in with the account the owner created for you.</p>
      {needsSetup ? (
        <p className="staffNotice">
          No owner account exists yet. <Link to="/staff/setup">Create the first owner account</Link>.
        </p>
      ) : null}
      <form className="staffForm" onSubmit={handleSubmit}>
        <label>
          Email
          <input
            type="email"
            name="email"
            autoComplete="username"
            value={email}
            onChange={(event) => setEmail(event.target.value)}
            required
          />
        </label>
        <label>
          Password
          <input
            type="password"
            name="password"
            autoComplete="current-password"
            value={password}
            onChange={(event) => setPassword(event.target.value)}
            required
          />
        </label>
        {error ? <p className="staffError">{error}</p> : null}
        <button className="staffButton" type="submit" disabled={submitting}>
          {submitting ? 'Signing in…' : 'Sign in'}
        </button>
      </form>
    </section>
  );
};

export default StaffLogin;
