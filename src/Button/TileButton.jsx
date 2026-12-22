import React from 'react';
import { waterdropRadius } from '../shared/waterdrop';
import './TileButton.scss';

/** A focusable picture or preview. The optional caption is part of its target. */
export const TileButton = React.forwardRef(function TileButton({
  size, caption, className, children, style, ...props
}, ref) {
  const bounds = size ? { width: size, height: size, borderRadius: waterdropRadius(size) } : {};
  return (
    <button {...props} type="button" ref={ref} style={{ ...bounds, ...style }}
      className={['mochi-tile', className].filter(Boolean).join(' ')}>
      {children}
      {caption != null && <span className="mochi-tile-caption">{caption}</span>}
    </button>
  );
});
