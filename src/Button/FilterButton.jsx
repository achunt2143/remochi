import React from 'react';
import './FilterButton.scss';

/** An independently toggleable filter or a tab in a parent-managed strip.
 * The owner decides selection, including whether all filters can be off. */
export const FilterButton = React.forwardRef(function FilterButton({
  active = false, count, appearance = 'soft', role, children, className, ...props
}, ref) {
  const state = role === 'tab' ? { 'aria-selected': active } : { 'aria-pressed': active };
  return (
    <button {...props} {...state} type="button" ref={ref} role={role}
      className={['mochi-filter', active && 'active', className].filter(Boolean).join(' ')}
      data-appearance={appearance}>
      <span>{children}</span>
      {count != null && <span className="mochi-filter-count">{count}</span>}
    </button>
  );
});
