import { useEffect, useState } from 'react';
import { staffApi } from './api';
import { useStaffAuth } from './staffAuthContext';

const StaffRecords = () => {
  const { user } = useStaffAuth();
  const isOwner = user?.role === 'owner';
  const [cleanup, setCleanup] = useState(null);
  const [exportError, setExportError] = useState('');
  const [exportNotice, setExportNotice] = useState('');
  const [cleanupError, setCleanupError] = useState('');
  const [cleanupNotice, setCleanupNotice] = useState('');
  const [exporting, setExporting] = useState(false);
  const [deleting, setDeleting] = useState(false);
  const [confirmDelete, setConfirmDelete] = useState(false);
  const [loadingCleanup, setLoadingCleanup] = useState(isOwner);

  const loadCleanup = async () => {
    if (!isOwner) return;
    const data = await staffApi.cleanupStatus();
    setCleanup(data);
  };

  useEffect(() => {
    if (!isOwner) return undefined;
    let cancelled = false;
    staffApi
      .cleanupStatus()
      .then((data) => {
        if (!cancelled) setCleanup(data);
      })
      .catch((err) => {
        if (!cancelled) {
          if (err.status === 401) {
            window.location.assign('/staff/login');
            return;
          }
          setCleanupError(err.message || 'Could not load previous-year cleanup');
        }
      })
      .finally(() => {
        if (!cancelled) setLoadingCleanup(false);
      });
    return () => {
      cancelled = true;
    };
  }, [isOwner]);

  const handleExport = async () => {
    setExportError('');
    setExportNotice('');
    setCleanupError('');
    setExporting(true);
    try {
      const filename = await staffApi.downloadBookingsCsv();
      setExportNotice(
        `${filename} downloaded to this computer. The CSV includes start date, start time, end date, and end time for every booking.`,
      );
      setConfirmDelete(false);
      await loadCleanup();
    } catch (err) {
      if (err.status === 401) {
        window.location.assign('/staff/login');
        return;
      }
      setExportError(err.message || 'Could not export bookings');
    } finally {
      setExporting(false);
    }
  };

  const handleDelete = async (event) => {
    event.preventDefault();
    if (!cleanup || !confirmDelete) return;
    setCleanupError('');
    setCleanupNotice('');
    setDeleting(true);
    try {
      const data = await staffApi.deletePreviousYearBookings(cleanup.previous_year);
      setCleanup(data);
      setConfirmDelete(false);
      setCleanupNotice(
        data.deleted
          ? `Deleted ${data.deleted} booking${data.deleted === 1 ? '' : 's'} from ${data.deleted_year}. ${data.current_year} bookings stayed.`
          : `There were no ${data.deleted_year} bookings to delete. ${data.current_year} bookings stayed.`,
      );
    } catch (err) {
      if (err.status === 401) {
        window.location.assign('/staff/login');
        return;
      }
      setCleanupError(err.message || 'Could not delete previous-year bookings');
      try {
        await loadCleanup();
      } catch {
        // Keep the delete error if the status refresh also fails.
      }
    } finally {
      setDeleting(false);
    }
  };

  const exportRequired = Boolean(cleanup?.export_required);
  const previousCount = cleanup?.previous_year_bookings ?? 0;
  const canDelete = isOwner && cleanup && !exportRequired && previousCount > 0 && confirmDelete;

  return (
    <div className="staffStack">
      <section className="staffCard">
        <p className="staffCard__eyebrow">Staff records</p>
        <h1>Export bookings</h1>
        <p className="staffCard__lead">
          Download every booking as a CSV file on this computer. The file includes start date, start
          time, end date, and end time, plus the car, customer, driver, and status.
        </p>
        {exportError ? <p className="staffError">{exportError}</p> : null}
        {exportNotice ? <p className="staffNotice">{exportNotice}</p> : null}
        <button className="staffButton" type="button" onClick={handleExport} disabled={exporting}>
          {exporting ? 'Preparing CSV…' : 'Download all bookings CSV'}
        </button>
      </section>

      {isOwner ? (
        <section className="staffCard">
          <p className="staffCard__eyebrow">Owner only</p>
          <h2>Previous-year cleanup</h2>
          <p className="staffCard__lead">
            Cleanup is manual. In {cleanup?.current_year ?? 'the current year'}, only{' '}
            {cleanup?.previous_year ?? 'the previous year'} bookings can be deleted.{' '}
            {cleanup?.current_year ?? 'The current year'} stays. Nothing is deleted automatically.
            Staff can still open old years on the calendar until those bookings are deleted.
          </p>
          {loadingCleanup ? <p className="staffPage__status">Loading cleanup status…</p> : null}
          {cleanupError ? <p className="staffError">{cleanupError}</p> : null}
          {cleanupNotice ? <p className="staffNotice">{cleanupNotice}</p> : null}
          {cleanup ? (
            <>
              <ul className="staffRecords__facts">
                <li>
                  {cleanup.previous_year_bookings} booking
                  {cleanup.previous_year_bookings === 1 ? '' : 's'} from {cleanup.previous_year} can
                  be deleted
                </li>
                <li>{cleanup.current_year} bookings stay</li>
                {cleanup.spanning_into_current_year ? (
                  <li>
                    {cleanup.spanning_into_current_year === 1
                      ? `1 trip that starts in ${cleanup.previous_year} and continues into ${cleanup.current_year} stays`
                      : `${cleanup.spanning_into_current_year} trips that start in ${cleanup.previous_year} and continue into ${cleanup.current_year} stay`}
                  </li>
                ) : null}
                <li>
                  {previousCount === 0
                    ? `No ${cleanup.previous_year} bookings left to delete.`
                    : cleanup.export_required
                      ? 'Download the CSV again before delete. Bookings changed after the last export, or no export has been saved yet.'
                      : `CSV export is current (${cleanup.last_export_booking_count} bookings).`}
                </li>
              </ul>
              <form className="staffForm" onSubmit={handleDelete}>
                <label className="staffBookingForm__check">
                  <input
                    type="checkbox"
                    checked={confirmDelete}
                    onChange={(event) => setConfirmDelete(event.target.checked)}
                    disabled={exportRequired || previousCount === 0}
                  />
                  I have saved the CSV on this computer and want to delete {cleanup.previous_year}{' '}
                  bookings
                </label>
                <button className="staffButton" type="submit" disabled={!canDelete || deleting}>
                  {deleting ? 'Deleting…' : `Delete ${cleanup.previous_year} bookings`}
                </button>
              </form>
            </>
          ) : null}
        </section>
      ) : (
        <section className="staffCard">
          <p className="staffCard__eyebrow">Owner only</p>
          <h2>Previous-year cleanup</h2>
          <p className="staffCard__lead">
            Only the owner can delete previous-year bookings. Staff can still open old years on the
            calendar.
          </p>
        </section>
      )}
    </div>
  );
};

export default StaffRecords;
