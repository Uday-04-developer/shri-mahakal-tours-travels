import { useEffect, useId, useMemo, useRef, useState } from 'react';
import { driverLabel } from './phone';

const matchesQuery = (driver, query) => {
  const needle = query.trim().toLowerCase();
  if (!needle) return true;
  return (
    driver.name.toLowerCase().includes(needle) || String(driver.phone || '').toLowerCase().includes(needle)
  );
};

const DriverPicker = ({
  drivers,
  value,
  onChange,
  onAddDriver,
  disabled = false,
}) => {
  const listboxId = useId();
  const rootRef = useRef(null);
  const selected = drivers.find((driver) => driver.id === value) ?? null;
  const [open, setOpen] = useState(false);
  const [query, setQuery] = useState('');
  const [highlightIndex, setHighlightIndex] = useState(-1);
  const [adding, setAdding] = useState(false);
  const [newName, setNewName] = useState('');
  const [newPhone, setNewPhone] = useState('');
  const [addError, setAddError] = useState('');
  const [savingDriver, setSavingDriver] = useState(false);

  const filtered = useMemo(
    () => drivers.filter((driver) => matchesQuery(driver, query)),
    [drivers, query],
  );

  const closeList = () => {
    setOpen(false);
    setHighlightIndex(-1);
    setQuery('');
  };

  useEffect(() => {
    const handlePointerDown = (event) => {
      if (!rootRef.current?.contains(event.target)) {
        closeList();
      }
    };
    document.addEventListener('pointerdown', handlePointerDown);
    return () => document.removeEventListener('pointerdown', handlePointerDown);
  }, []);

  const selectDriver = (driverId) => {
    onChange(driverId);
    closeList();
  };

  const handleKeyDown = (event) => {
    if (disabled) return;

    if (!open && (event.key === 'ArrowDown' || event.key === 'Enter')) {
      event.preventDefault();
      setOpen(true);
      return;
    }

    if (event.key === 'Escape' && (open || adding)) {
      event.preventDefault();
      event.stopPropagation();
      setAdding(false);
      closeList();
      return;
    }

    if (!open) return;

    const optionCount = filtered.length + 1;
    if (event.key === 'ArrowDown') {
      event.preventDefault();
      setHighlightIndex((current) => (current + 1) % optionCount);
    } else if (event.key === 'ArrowUp') {
      event.preventDefault();
      setHighlightIndex((current) => (current <= 0 ? optionCount - 1 : current - 1));
    } else if (event.key === 'Enter') {
      event.preventDefault();
      if (highlightIndex === 0) {
        selectDriver('');
      } else if (highlightIndex > 0) {
        selectDriver(filtered[highlightIndex - 1].id);
      }
    }
  };

  const startAdd = () => {
    setAdding(true);
    setAddError('');
    setNewName(query.trim());
    setNewPhone('');
    closeList();
  };

  const handleAddDriver = async () => {
    if (!newName.trim() || !newPhone.trim()) {
      setAddError('Driver name and phone are required');
      return;
    }
    setSavingDriver(true);
    setAddError('');
    try {
      const driver = await onAddDriver({ name: newName.trim(), phone: newPhone.trim() });
      onChange(driver.id);
      setAdding(false);
      setNewName('');
      setNewPhone('');
    } catch (err) {
      setAddError(err.message || 'Could not add the driver');
    } finally {
      setSavingDriver(false);
    }
  };

  const activeDescendant =
    highlightIndex >= 0 ? `${listboxId}-option-${highlightIndex}` : undefined;

  return (
    <div className="staffDriverPicker" ref={rootRef}>
      <p className="staffDriverPicker__label">
        Driver <span className="staffBookingForm__optional">optional</span>
      </p>
      {selected ? (
        <p className="staffDriverPicker__selected" data-selected-driver={selected.id}>
          {driverLabel(selected)}
          {selected.active === 0 ? ' · inactive' : ''}
        </p>
      ) : (
        <p className="staffDriverPicker__selected staffDriverPicker__selected--empty">No driver selected</p>
      )}

      <div className="staffDriverPicker__combo">
        <div className="staffDriverPicker__controls">
          <input
            type="text"
            role="combobox"
            name="driver_search"
            aria-label="Search drivers"
            aria-autocomplete="list"
            aria-expanded={open}
            aria-controls={listboxId}
            aria-activedescendant={activeDescendant}
            placeholder="Search by name or phone"
            autoComplete="off"
            disabled={disabled}
            value={query}
            onChange={(event) => {
              setQuery(event.target.value);
              setOpen(true);
              setHighlightIndex(-1);
            }}
            onFocus={() => {
              if (!disabled) setOpen(true);
            }}
            onKeyDown={handleKeyDown}
          />
          {selected ? (
            <button
              className="staffButton staffButton--ghost"
              type="button"
              onClick={() => onChange('')}
              disabled={disabled}
            >
              Clear
            </button>
          ) : null}
        </div>

        {open && !disabled ? (
          <ul id={listboxId} className="staffDriverPicker__list" role="listbox" aria-label="Drivers">
            <li
              id={`${listboxId}-option-0`}
              className={`staffDriverPicker__option${highlightIndex === 0 ? ' is-active' : ''}`}
              role="option"
              aria-selected={!value}
              onMouseEnter={() => setHighlightIndex(0)}
              onMouseDown={(event) => event.preventDefault()}
              onClick={() => selectDriver('')}
            >
              No driver
            </li>
            {filtered.map((driver, index) => (
              <li
                key={driver.id}
                id={`${listboxId}-option-${index + 1}`}
                className={`staffDriverPicker__option${highlightIndex === index + 1 ? ' is-active' : ''}`}
                role="option"
                aria-selected={value === driver.id}
                onMouseEnter={() => setHighlightIndex(index + 1)}
                onMouseDown={(event) => event.preventDefault()}
                onClick={() => selectDriver(driver.id)}
              >
                {driverLabel(driver)}
              </li>
            ))}
            {filtered.length === 0 ? (
              <li className="staffDriverPicker__empty" role="presentation">
                No matching drivers
              </li>
            ) : null}
          </ul>
        ) : null}
      </div>

      {!disabled ? (
        <button className="staffDriverPicker__add" type="button" onClick={startAdd}>
          Add a new driver
        </button>
      ) : null}

      {adding && !disabled ? (
        <div className="staffDriverPicker__new" data-add-driver-from-booking="true">
          <label>
            New driver name
            <input
              type="text"
              name="new_driver_name"
              value={newName}
              onChange={(event) => setNewName(event.target.value)}
              autoComplete="off"
            />
          </label>
          <label>
            New driver phone
            <input
              type="tel"
              name="new_driver_phone"
              value={newPhone}
              onChange={(event) => setNewPhone(event.target.value)}
              autoComplete="off"
            />
          </label>
          {addError ? <p className="staffError">{addError}</p> : null}
          <div className="staffBookingForm__actions">
            <button
              className="staffButton"
              type="button"
              onClick={handleAddDriver}
              disabled={savingDriver}
            >
              {savingDriver ? 'Saving driver…' : 'Save driver and select'}
            </button>
            <button
              className="staffButton staffButton--ghost"
              type="button"
              onClick={() => {
                setAdding(false);
                setAddError('');
              }}
              disabled={savingDriver}
            >
              Cancel add
            </button>
          </div>
        </div>
      ) : null}
    </div>
  );
};

export default DriverPicker;
