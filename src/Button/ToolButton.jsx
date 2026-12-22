import React from 'react';
import './ToolButton.scss';

/** A local affordance on a field, panel or other object. Give a symbol
 * an accessible name. Text commands belong to the capped Button. */
export const ToolButton = React.forwardRef(function ToolButton({
  className, size = 30, children, style, ...props
}, ref) {
  return (
    <button {...props} type="button" ref={ref}
      className={['mochi-tool', className].filter(Boolean).join(' ')}
      style={{ '--mochi-tool-size': typeof size === 'number' ? size + 'px' : size, ...style }}>
      {children}
    </button>
  );
});
