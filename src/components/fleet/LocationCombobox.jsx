import { useEffect, useId, useMemo, useRef, useState } from 'react';
import { searchLocations } from '../../services/locationSearch';
import './LocationCombobox.css';

const LocationCombobox = ({
  id,
  label,
  value,
  onChange,
  placeholder,
  required = false,
  error,
  errorId,
}) => {
  const listboxId = useId();
  const rootRef = useRef(null);

  const [isOpen, setIsOpen] = useState(false);
  const [query, setQuery] = useState(value);
  const [highlightIndex, setHighlightIndex] = useState(-1);

  const suggestions = useMemo(() => searchLocations(query), [query]);

  const closeList = () => {
    setIsOpen(false);
    setHighlightIndex(-1);
  };

  const selectLocation = (location) => {
    onChange(location.label);
    setQuery(location.label);
    closeList();
  };

  const handleInputChange = (event) => {
    const next = event.target.value;
    setQuery(next);
    onChange(next);
    setIsOpen(true);
    setHighlightIndex(-1);
  };

  const handleKeyDown = (event) => {
    if (!isOpen && (event.key === 'ArrowDown' || event.key === 'ArrowUp')) {
      setIsOpen(true);
      return;
    }

    if (event.key === 'Escape') {
      closeList();
      return;
    }

    if (!suggestions.length) return;

    if (event.key === 'ArrowDown') {
      event.preventDefault();
      setHighlightIndex((current) => (current + 1) % suggestions.length);
    } else if (event.key === 'ArrowUp') {
      event.preventDefault();
      setHighlightIndex((current) =>
        current <= 0 ? suggestions.length - 1 : current - 1
      );
    } else if (event.key === 'Enter' && highlightIndex >= 0) {
      event.preventDefault();
      selectLocation(suggestions[highlightIndex]);
    }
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

  const activeDescendant =
    highlightIndex >= 0 ? `${listboxId}-option-${highlightIndex}` : undefined;

  return (
    <div className="locationCombo" ref={rootRef}>
      <label className="locationCombo__label" htmlFor={id}>
        {label}
      </label>

      <input
        id={id}
        className="locationCombo__input"
        type="text"
        role="combobox"
        aria-autocomplete="list"
        aria-expanded={isOpen}
        aria-controls={listboxId}
        aria-activedescendant={activeDescendant}
        aria-invalid={Boolean(error)}
        aria-describedby={error ? errorId : undefined}
        value={query}
        placeholder={placeholder}
        required={required}
        autoComplete="off"
        onChange={handleInputChange}
        onFocus={() => setIsOpen(true)}
        onKeyDown={handleKeyDown}
      />

      {isOpen && suggestions.length > 0 ? (
        <ul
          id={listboxId}
          className="locationCombo__list"
          role="listbox"
          aria-label={`${label} suggestions`}
        >
          {suggestions.map((location, index) => (
            <li
              key={location.id}
              id={`${listboxId}-option-${index}`}
              className={`locationCombo__option${
                highlightIndex === index ? ' locationCombo__option--active' : ''
              }`}
              role="option"
              aria-selected={value === location.label}
              onMouseEnter={() => setHighlightIndex(index)}
              onMouseDown={(event) => event.preventDefault()}
              onClick={() => selectLocation(location)}
            >
              {location.label}
            </li>
          ))}
        </ul>
      ) : null}

      {error ? (
        <p className="locationCombo__error" id={errorId} role="alert">
          {error}
        </p>
      ) : null}
    </div>
  );
};

export default LocationCombobox;
