import { useEffect, useState } from 'react';
import { staffApi } from './api';
import { useStaffAuth } from './staffAuthContext';

const StaffAccounts = () => {
  const { user } = useStaffAuth();
  const [users, setUsers] = useState([]);
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [notice, setNotice] = useState('');
  const [loading, setLoading] = useState(true);
  const [submitting, setSubmitting] = useState(false);

  const loadUsers = async () => {
    const data = await staffApi.listUsers();
    setUsers(data.users ?? []);
  };

  useEffect(() => {
    let cancelled = false;
    staffApi
      .listUsers()
      .then((data) => {
        if (!cancelled) setUsers(data.users ?? []);
      })
      .catch((err) => {
        if (!cancelled) setError(err.message || 'Could not load staff accounts');
      })
      .finally(() => {
        if (!cancelled) setLoading(false);
      });
    return () => {
      cancelled = true;
    };
  }, []);

  const handleAdd = async (event) => {
    event.preventDefault();
    setError('');
    setNotice('');
    setSubmitting(true);
    try {
      await staffApi.addUser(email, password);
      setEmail('');
      setPassword('');
      setNotice('Staff account saved. Share the password with that person privately.');
      await loadUsers();
    } catch (err) {
      setError(err.message || 'Could not add staff');
    } finally {
      setSubmitting(false);
    }
  };

  const handleRemove = async (account) => {
    const confirmed = window.confirm(`Remove staff access for ${account.email}?`);
    if (!confirmed) return;
    setError('');
    setNotice('');
    try {
      await staffApi.removeUser(account.id);
      setNotice(`${account.email} can no longer sign in.`);
      await loadUsers();
    } catch (err) {
      setError(err.message || 'Could not remove staff');
    }
  };

  return (
    <div className="staffStack">
      <section className="staffCard">
        <p className="staffCard__eyebrow">Owner only</p>
        <h1>Staff accounts</h1>
        <p className="staffCard__lead">
          Add a staff login here. Removed accounts stay in history so past bookings keep their
          author, but that person cannot sign in.
        </p>
        <form className="staffForm" onSubmit={handleAdd}>
          <label>
            Staff email
            <input
              type="email"
              name="email"
              autoComplete="off"
              value={email}
              onChange={(event) => setEmail(event.target.value)}
              required
            />
          </label>
          <label>
            Temporary password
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
          {error ? <p className="staffError">{error}</p> : null}
          {notice ? <p className="staffNotice">{notice}</p> : null}
          <button className="staffButton" type="submit" disabled={submitting}>
            {submitting ? 'Saving…' : 'Add staff'}
          </button>
        </form>
      </section>

      <section className="staffCard">
        <h2>Current accounts</h2>
        {loading ? <p>Loading accounts…</p> : null}
        {!loading && users.length === 0 ? <p>No staff accounts yet.</p> : null}
        <ul className="staffList">
          {users.map((account) => (
            <li key={account.id} className="staffList__item">
              <div>
                <p className="staffList__email">{account.email}</p>
                <p className="staffList__meta">
                  {account.role}
                  {account.active === 1 ? '' : ' · removed'}
                  {account.id === user.id ? ' · you' : ''}
                </p>
              </div>
              {account.role === 'staff' && account.active === 1 ? (
                <button
                  className="staffButton staffButton--ghost"
                  type="button"
                  onClick={() => handleRemove(account)}
                >
                  Remove
                </button>
              ) : null}
            </li>
          ))}
        </ul>
      </section>
    </div>
  );
};

export default StaffAccounts;
