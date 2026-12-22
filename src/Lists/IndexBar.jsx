import React from 'react';
import './IndexBar.scss';

/** A directory's jump targets, including unavailable sections for orientation. */
export function IndexBar({ items = [], onSelect, className, ...props }) {
  return (
    <div {...props} className={['mochi-index-bar', className].filter(Boolean).join(' ')}>
      {items.map(({ value, label, disabled }) => (
        <button key={value} type="button" disabled={disabled} aria-label={label}
          onClick={() => onSelect?.(value)}>{value}</button>
      ))}
    </div>
  );
}
