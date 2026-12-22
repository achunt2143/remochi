import React from 'react';
import './WordDivider.scss';

/** A named break between groups of related rows, such as today's and earlier notes. */
export default function WordDivider({ content, children, className = '', ...rest }) {
  const text = content ?? children;
  if (text == null || !String(text).trim()) return null;
  return (
    <div role="separator" aria-label={String(text)}
      {...rest} className={['remochi-word-divider', className].filter(Boolean).join(' ')}>
      <span>{text}</span>
    </div>
  );
}
