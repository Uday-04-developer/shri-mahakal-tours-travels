import { useEffect, useMemo, useState } from 'react';
import { staffApi } from './api';
import { telHref, whatsappHref } from './phone';

const emptyDraft = { name: '', phone: '' };

const StaffDrivers = () => {
  const [drivers, setDrivers] = useState([]);
  const [query, setQuery] = useState('');
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [editingId, setEditingId] = useState('');
  const [draft, setDraft] = useState(emptyDraft);
  const [error, setError] = useState('');
  const [notice, setNotice] = useState('');
  const [loading, setLoading] = useState(true);
  const [submitting, setSubmitting] = useState(false);

  const loadDrivers = async () => {
    const data = await staffApi.listDrivers();
    setDrivers(data.drivers ?? []);
  };

  useEffect(() => {
    let cancelled = false;
    staffApi
      .listDrivers()
      .then((data) => {
        if (!cancelled) setDrivers(data.drivers ?? []);
      })
      .catch((err) => {
        if (!cancelled) {
          if (err.status === 401) {
            window.location.assign('/staff/login');
            return;
          }
          setError(err.message || 'Could not load drivers');
        }
      })
      .finally(() => {
        if (!cancelled) setLoading(false);
      });
    return () => {
      cancelled = true;
    };
  }, []);

  const visibleDrivers = useMemo(() => {
    const needle = query.trim().toLowerCase();
    if (!needle) return drivers;
    return drivers.filter(
      (driver) =>
        driver.name.toLowerCase().includes(needle) ||
        String(driver.phone || '').toLowerCase().includes(needle),
    );
  }, [drivers, query]);

  const handleAdd = async (event) => {
    event.preventDefault();
    setError('');
    setNotice('');
    setSubmitting(true);
    try {
      await staffApi.createDriver({ name: name.trim(), phone: phone.trim() });
      setName('');
      setPhone('');
      setNotice('Driver added to the phone book.');
      await loadDrivers();
    } catch (err) {
      if (err.status === 401) {
        window.location.assign('/staff/login');
        return;
      }
      setError(err.message || 'Could not add the driver');
    } finally {
      setSubmitting(false);
    }
  };

  const startEdit = (driver) => {
    setEditingId(driver.id);
    setDraft({ name: driver.name, phone: driver.phone });
    setError('');
    setNotice('');
  };

  const handleSaveEdit = async (event) => {
    event.preventDefault();
    setError('');
    setNotice('');
    setSubmitting(true);
    try {
      await staffApi.updateDriver(editingId, {
        name: draft.name.trim(),
        phone: draft.phone.trim(),
      });
      setEditingId('');
      setDraft(emptyDraft);
      setNotice('Driver details saved.');
      await loadDrivers();
    } catch (err) {
      if (err.status === 401) {
        window.location.assign('/staff/login');
        return;
      }
      setError(err.message || 'Could not save the driver');
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="staffStack">
      <section className="staffCard">
        <p className="staffCard__eyebrow">Driver phone book</p>
        <h1>Drivers</h1>
        <p className="staffCard__lead">
          Keep each driver’s name and phone here. Call or WhatsApp from this list, and pick the
          same drivers when you add or edit a booking.
        </p>
        <form className="staffForm" onSubmit={handleAdd}>
          <label>
            Driver name
            <input
              type="text"
              name="name"
              autoComplete="off"
              value={name}
              onChange={(event) => setName(event.target.value)}
              required
            />
          </label>
          <label>
            Driver phone
            <input
              type="tel"
              name="phone"
              autoComplete="off"
              value={phone}
              onChange={(event) => setPhone(event.target.value)}
              required
            />
          </label>
          {error && !editingId ? <p className="staffError">{error}</p> : null}
          {notice && !editingId ? <p className="staffNotice">{notice}</p> : null}
          <button className="staffButton" type="submit" disabled={submitting}>
            {submitting && !editingId ? 'Saving…' : 'Add driver'}
          </button>
        </form>
      </section>

      <section className="staffCard">
        <h2>Phone book</h2>
        <label className="staffDrivers__search">
          Search
          <input
            type="search"
            name="driver_filter"
            value={query}
            onChange={(event) => setQuery(event.target.value)}
            placeholder="Search by name or phone"
          />
        </label>
        {loading ? <p>Loading drivers…</p> : null}
        {!loading && drivers.length === 0 ? <p>No drivers in the phone book yet.</p> : null}
        {!loading && drivers.length > 0 && visibleDrivers.length === 0 ? (
          <p>No drivers match that search.</p>
        ) : null}
        {error && editingId ? <p className="staffError">{error}</p> : null}
        {notice && editingId ? <p className="staffNotice">{notice}</p> : null}
        <ul className="staffList">
          {visibleDrivers.map((driver) => {
            const callUrl = telHref(driver.phone);
            const chatUrl = whatsappHref(driver.phone);
            const editing = editingId === driver.id;

            return (
              <li key={driver.id} className="staffList__item staffDriverItem" data-driver-id={driver.id}>
                {editing ? (
                  <form className="staffForm staffDriverItem__edit" onSubmit={handleSaveEdit}>
                    <label>
                      Driver name
                      <input
                        type="text"
                        name="edit_name"
                        value={draft.name}
                        onChange={(event) =>
                          setDraft((current) => ({ ...current, name: event.target.value }))
                        }
                        required
                      />
                    </label>
                    <label>
                      Driver phone
                      <input
                        type="tel"
                        name="edit_phone"
                        value={draft.phone}
                        onChange={(event) =>
                          setDraft((current) => ({ ...current, phone: event.target.value }))
                        }
                        required
                      />
                    </label>
                    <div className="staffBookingForm__actions">
                      <button className="staffButton" type="submit" disabled={submitting}>
                        {submitting ? 'Saving…' : 'Save driver'}
                      </button>
                      <button
                        className="staffButton staffButton--ghost"
                        type="button"
                        onClick={() => {
                          setEditingId('');
                          setDraft(emptyDraft);
                        }}
                        disabled={submitting}
                      >
                        Cancel
                      </button>
                    </div>
                  </form>
                ) : (
                  <>
                    <div>
                      <p className="staffList__email">{driver.name}</p>
                      <p className="staffList__meta">{driver.phone}</p>
                    </div>
                    <div className="staffDriverItem__actions">
                      {callUrl ? (
                        <a className="staffButton staffButton--ghost" href={callUrl}>
                          Call
                        </a>
                      ) : null}
                      {chatUrl ? (
                        <a
                          className="staffButton staffButton--ghost"
                          href={chatUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                        >
                          WhatsApp
                        </a>
                      ) : null}
                      <button
                        className="staffButton staffButton--ghost"
                        type="button"
                        onClick={() => startEdit(driver)}
                      >
                        Edit
                      </button>
                    </div>
                  </>
                )}
              </li>
            );
          })}
        </ul>
      </section>
    </div>
  );
};

export default StaffDrivers;
