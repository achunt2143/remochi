// MochiDropdown.jsx
import React, { useState, useRef } from 'react';
import MochiMenu from './MochiMenu';
import './MochiDropdown.scss';

/**
 * MochiDropdown
 *
 * A styled trigger button that opens a MochiMenu (contextual popup) with a
 * list of options. Mirrors the mochi.Menu + mochi.MenuDecorator pattern.
 *
 * Props:
 *   options      {Array}    Array of option objects:
 *                             { value, label }                — normal item
 *                             { divider: true }               — horizontal rule
 *                             { sectionLabel: true, label }   — section header
 *   value        {*}        Currently selected value
 *   onChange     {Function} Called with the selected option's value
 *   label        {string}   Optional field label rendered above the trigger
 *   placeholder  {string}   Text shown when nothing is selected
 *   disabled     {boolean}  Disables the trigger
 *   maxHeight    {number}   Max height of the menu in px (default: 200)
 *   className    {string}   Extra class on the root wrapper
 */
const MochiDropdown = React.forwardRef(({
  options = [],
  value,
  onChange,
  label,
  placeholder = 'Select an option…',
  disabled = false,
  maxHeight = 200,
  'aria-label': ariaLabel,
  className = '',
  ...rest
}, ref) => {
  const [isOpen, setIsOpen] = useState(false);
  const triggerRef = useRef(null);

  const selectedOption = options.find(
    opt => !opt.divider && !opt.sectionLabel && opt.value === value
  );

  const handleSelect = (option) => {
    if (option.divider || option.sectionLabel || option.disabled) return;
    onChange?.(option.value);
    setIsOpen(false);
  };

  const handleTrigger = () => {
    if (!disabled) setIsOpen(o => !o);
  };

  return (
    <div {...rest} ref={ref} className={['mochi-dropdown', className].filter(Boolean).join(' ')}>
      {label && <label className="mochi-dropdown-label">{label}</label>}

      {/* Activator — mirrors mochi.MenuDecorator activating control */}
      <div
        ref={triggerRef}
        className={[
          'mochi-dropdown-trigger',
          disabled && 'disabled',
          isOpen   && 'open',
        ].filter(Boolean).join(' ')}
        onClick={handleTrigger}
        role="combobox"
        aria-label={ariaLabel ?? label}
        aria-disabled={disabled || undefined}
        aria-expanded={isOpen}
        aria-haspopup="listbox"
        tabIndex={disabled ? -1 : 0}
        onKeyDown={(e) => {
          if (e.key === ' ' || e.key === 'Enter') { e.preventDefault(); handleTrigger(); }
          // Escape is handled by the menu's escape layer (see MochiMenu).
        }}
      >
        <span className="mochi-dropdown-value">
          {selectedOption ? selectedOption.label : placeholder}
        </span>
        <span className={`mochi-dropdown-arrow ${isOpen ? 'open' : ''}`}>{'\u25BC'}</span>
      </div>

      {/* mochi.Menu equivalent — contextual popup portal */}
      <MochiMenu
        isOpen={isOpen}
        anchorEl={triggerRef}
        onClose={() => setIsOpen(false)}
        maxHeight={maxHeight}
      >
        {options.map((option, idx) => {
          // Divider — mochi-menu-divider
          if (option.divider) {
            return <div key={idx} className="mochi-menu-divider" role="separator" />;
          }
          // Section label — mochi-menu-label
          if (option.sectionLabel) {
            return <div key={idx} className="mochi-menu-label">{option.label}</div>;
          }
          // Normal item — mochi.MenuItem
          const isSelected = option.value === value;
          return (
            <div
              key={option.value ?? idx}
              className={[
                'mochi-menu-item',
                isSelected      && 'selected',
                option.disabled && 'disabled',
              ].filter(Boolean).join(' ')}
              role="option"
              aria-selected={isSelected}
              onClick={() => handleSelect(option)}
            >
              {isSelected && <span className="mochi-menu-item-check" aria-hidden="true">✓</span>}
              {option.label}
            </div>
          );
        })}
      </MochiMenu>
    </div>
  );
});

MochiDropdown.displayName = 'MochiDropdown';

export default MochiDropdown;
