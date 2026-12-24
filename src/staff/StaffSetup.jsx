import { useEffect, useState } from 'react';
import { Link, Navigate, useNavigate } from 'react-router-dom';
import { staffApi } from './api';
import { useStaffAuth } from './staffAuthContext';

const StaffSetup = () => {
  const { user, ready, setUser } = useStaffAuth();
  const navigate = useNavigate();
  const [status, setStatus] = useState(null);
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [confirm, setConfirm] = useState('');
  const [setupToken, setSetupToken] = useState('');
  const [error, setError] = useState('');
  const [submitting, setSubmitting] = useState(false);

  useEffect(() => {
    let cancelled = false;
    staffApi
      .setupStatus()
      .then((data) => {
        if (!cancelled) setStatus(data);
      })
      .catch((err) => {
        if (!cancelled) setError(err.message || 'Could not check setup status');
      });
    return () => {
      cancelled = true;
    };
  }, []);

  if (ready && user) return <Navigate to="/staff" replace />;

  if (status && !status.needsSetup) {
    return (
      <section className="staffCard">
        <h1>Owner already created</h1>
        <p className="staffCard__lead">
          The first owner account exists. Further staff accounts are added by the owner after login.
        </p>
        <p>
          <Link to="/staff/login">Go to staff login</Link>
        </p>
      </section>
    );
  }

  const handleSubmit = async (event) => {
    event.preventDefault();
    setError('');
    if (password !== confirm) {
      setError('Passwords do not match');
      return;
    }
    setSubmitting(true);
    try {
      const data = await staffApi.setup(email, password, setupToken);
      setUser(data.user);
      navigate('/staff', { replace: true });
    } catch (err) {
      setError(err.message || 'Could not create the owner account');
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <section className="staffCard">
      <p className="staffCard__eyebrow">One-time setup</p>
      <h1>Create the owner account</h1>
      <p className="staffCard__lead">
        This runs once, while no staff users exist. After that, the owner adds staff from the staff
        area. Do not share this password in the repository.
      </p>
      {status?.setupTokenRequired ? (
        <p className="staffNotice">This site requires the setup token from the operator.</p>
      ) : null}
      <form className="staffForm" onSubmit={handleSubmit}>
        <label>
          Owner email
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
            autoComplete="new-password"
            minLength={8}
            value={password}
            onChange={(event) => setPassword(event.target.value)}
            required
          />
        </label>
        <label>
          Confirm password
          <input
            type="password"
            name="confirm"
            autoComplete="new-password"
            minLength={8}
            value={confirm}
            onChange={(event) => setConfirm(event.target.value)}
            required
          />
        </label>
        {status?.setupTokenRequired ? (
          <label>
            Setup token
            <input
              type="password"
              name="setupToken"
              autoComplete="off"
              value={setupToken}
              onChange={(event) => setSetupToken(event.target.value)}
              required
            />
          </label>
        ) : null}
        {error ? <p className="staffError">{error}</p> : null}
        <button className="staffButton" type="submit" disabled={submitting || !status}>
          {submitting ? 'Creating…' : 'Create owner account'}
        </button>
      </form>
    </section>
  );
};

export default StaffSetup;
