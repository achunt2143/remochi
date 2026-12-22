import React from 'react';
import './Breadcrumb.scss';

/** A location in a path. Render siblings in reading order in a labelled nav. */
export function Breadcrumb({ current = false, first = false, className, children, ...props }) {
  return (
    <button {...props} type="button" aria-current={current ? 'page' : undefined}
      className={['mochi-breadcrumb', className].filter(Boolean).join(' ')}>
      {!first && <svg aria-hidden="true" width="14" height="14" viewBox="0 0 14 14">
        <path d="M5 3l4 4-4 4" fill="none" stroke="currentColor" strokeWidth="1.4" />
      </svg>}
      <span>{children}</span>
    </button>
  );
}
