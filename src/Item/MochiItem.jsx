// MochiItem.jsx
import React from 'react';
import './MochiItem.scss';

const MochiItem = ({
  children,
  title,
  subtitle,
  icon,
  rightContent,
  onClick,
  onIconClick,
  iconLabel,
  selected,
  disabled = false,
  hoverable = true,
  variant = 'default', // 'default', 'compact', 'detailed', 'plain'
  className = '',
  onKeyDown: userOnKeyDown,
  ...rest
}) => {
  const handleClick = (e) => {
    if (!disabled && onClick) {
      onClick(e);
    }
  };

  const handleIconClick = (e) => {
    e.stopPropagation();
    if (!disabled && onIconClick) {
      onIconClick(e);
    }
  };

  // If the icon has its own action, expose two sibling controls. Otherwise
  // one keyboard stop and one hit area cover the entire item.
  const split = Boolean(icon && onIconClick);
  // A selectable listbox row uses the same activation keys, with option semantics.
  const option = rest.role === 'option';
  const rowAction = onClick ? {
    role: rest.role ?? 'button',
    [option ? 'aria-selected' : 'aria-pressed']: option || variant !== 'plain' || selected != null
      ? Boolean(selected) : undefined,
    'aria-disabled': disabled || undefined,
    tabIndex: disabled ? undefined : (rest.tabIndex ?? 0),
  } : {};
  const activate = (e) => {
    userOnKeyDown?.(e);
    if (!e.defaultPrevented && !e.altKey && !e.ctrlKey && !e.metaKey && !e.shiftKey && onClick && !disabled && (e.key === 'Enter' || e.key === ' ')) {
      e.preventDefault();
      onClick(e);
    }
  };

  // Custom row content can supply its own layout, retaining the same
  // keyboard activation, disabled state and selection as a standard row.
  if (variant === 'plain' && !split) {
    return (
      <div {...rest} {...rowAction} title={title} onClick={handleClick} onKeyDown={activate}
        className={['mochi-item-plain', hoverable && 'hoverable', className].filter(Boolean).join(' ')}>
        {children ?? title}
      </div>
    );
  }

  return (
    <div
      {...rest}
      className={`mochi-item mochi-item-${variant} ${selected ? 'selected' : ''} ${
        disabled ? 'disabled' : ''
      } ${hoverable ? 'hoverable' : ''} ${onClick ? 'clickable' : ''} ${className}`}
      onClick={handleClick}
      {...(!split && rowAction)}
      onKeyDown={split ? undefined : activate}
    >
      {icon && (
        <div
          className="mochi-item-icon"
          onClick={onIconClick ? handleIconClick : undefined}
          aria-hidden={!split || undefined}
          aria-label={split ? iconLabel || (typeof title === 'string' ? title : undefined) : undefined}
          aria-disabled={split && disabled || undefined}
          onKeyDown={split ? (event) => {
            if (event.key === 'Enter' || event.key === ' ') {
              event.preventDefault();
              event.currentTarget.click();
            }
          } : undefined}
          role={onIconClick ? 'button' : undefined}
          tabIndex={onIconClick && !disabled ? 0 : undefined}
        >
          {typeof icon === 'string' ? <span>{icon}</span> : icon}
        </div>
      )}

      <div className="mochi-item-content" {...(split && rowAction)} onKeyDown={split ? activate : undefined}>
        {title && <div className="mochi-item-title">{title}</div>}
        {subtitle && <div className="mochi-item-subtitle">{subtitle}</div>}
        {children && <div className="mochi-item-body">{children}</div>}
      </div>

      {rightContent && <div className="mochi-item-right">{rightContent}</div>}
    </div>
  );
};

export default MochiItem;
