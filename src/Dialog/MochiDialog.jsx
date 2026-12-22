// MochiDialog.jsx
// Mochi modal dialog: a centered card over a scrim (see MochiDialog.scss).
// Renders via React portal into document.body so no parent context can clip it.
import React, { useEffect, useRef, useCallback, useId } from 'react';
import { createPortal } from 'react-dom';
import './MochiDialog.scss';
import { Button as MochiButton } from '../Button';
import { Input as MochiInput } from '../Input';
import { Divider } from '../Divider';
import { useEscapeLayer, hasLayerAbove } from '../shared/escapeStack';

/** The card for hosts that supply their own modal layer and focus management. */
export const DialogSurface = React.forwardRef(function DialogSurface({
  as: Root = 'div', title, titleProps, icon, actions, contentProps, children, closeButton,
  size = 'default', tone = 'normal', className = '', ...rest
}, ref) {
  const id = useId();
  const heading = titleProps?.id ?? id;
  return (
    <Root role="dialog" aria-modal="true" aria-labelledby={title ? heading : undefined}
      tabIndex={-1} {...rest} ref={ref} data-tone={tone}
      className={['mochi-dialog', 'mochi-dialog-' + size, tone !== 'normal' && 'mochi-dialog--' + tone, className].filter(Boolean).join(' ')}>
      {title && (
        <>
          <div className="mochi-dialog-header" style={icon ? { alignItems: 'center' } : undefined}>
            {icon}
            <h2 {...titleProps} id={heading} className="mochi-dialog-title">{title}</h2>
            {closeButton}
          </div>
          <Divider />
        </>
      )}
      {children != null && <div {...contentProps} className="mochi-dialog-content">{children}</div>}
      {actions && <div className="mochi-dialog-actions">{actions}</div>}
    </Root>
  );
});

const MochiDialog = ({
  isOpen = false,
  onClose,
  title,
  children,
  type = 'default',       // 'default' | 'alert' | 'confirm' | 'prompt'
  onConfirm,
  onCancel,
  confirmText = 'OK',
  cancelText = 'Cancel',
  // webOS HIG: green marks the positive choice in a yes/no decision; pass
  // 'warning' when confirming a destructive action (e.g. Delete).
  confirmType = 'affirmative',
  // Mochi/webOS dialogs close through their buttons, the scrim or Escape;
  // the × is opt-in.
  showCloseButton = false,
  size = 'medium',        // 'small' | 'medium' | 'large'
  className = '',
  promptValue = '',
  onPromptChange,
  // Custom actions: [{ label, onClick, type? }]
  actions,
  tone = 'normal',        // 'normal' | 'warning' | 'error'
  ...rest
}) => {
  const dialogRef = useRef(null);
  const titleId = useId();

  // Escape closes only the topmost layer (a menu or popover open inside the
  // dialog goes first).
  const layerRef = useEscapeLayer(isOpen, onClose);
  // A press that lands while a layer above is open (it closes that layer on
  // pointerdown) must not also close the dialog through the scrim click.
  const pressedUnderLayer = useRef(false);

  // Scroll lock
  useEffect(() => {
    if (isOpen) document.body.style.overflow = 'hidden';
    return () => { document.body.style.overflow = ''; };
  }, [isOpen]);

  // Focus trap: move focus into dialog when opened
  useEffect(() => {
    if (isOpen && dialogRef.current) {
      const focusable = dialogRef.current.querySelector(
        'button, [href], input, select, textarea, [tabindex]:not([tabindex="-1"])'
      );
      (focusable || dialogRef.current).focus();
    }
  }, [isOpen]);

  const handleOverlayPointerDown = useCallback(() => {
    pressedUnderLayer.current = !!layerRef.current && hasLayerAbove(layerRef.current);
  }, [layerRef]);

  const handleOverlayClick = useCallback((e) => {
    if (pressedUnderLayer.current) { pressedUnderLayer.current = false; return; }
    if (e.target === e.currentTarget && onClose) onClose();
  }, [onClose]);

  const handleConfirm = useCallback(() => {
    onConfirm?.(type === 'prompt' ? promptValue : true);
    onClose?.();
  }, [onConfirm, onClose, type, promptValue]);

  const handleCancel = useCallback(() => {
    onCancel?.();
    onClose?.();
  }, [onCancel, onClose]);

  const renderActions = () => {
    // Custom actions array takes priority over type-based defaults
    if (actions?.length) {
      return (
        <>
          {actions.map((action, i) => (
            <MochiButton
              key={i}
              type={action.type || 'normal'}
              onClick={action.onClick}
            >
              {action.label}
            </MochiButton>
          ))}
        </>
      );
    }

    if (type === 'alert') {
      return (
        <>
          <MochiButton onClick={handleConfirm}>{confirmText}</MochiButton>
        </>
      );
    }

    if (type === 'confirm' || type === 'prompt') {
      return (
        <>
          <MochiButton onClick={handleCancel}>{cancelText}</MochiButton>
          <MochiButton type={confirmType} onClick={handleConfirm}>{confirmText}</MochiButton>
        </>
      );
    }

    return null;
  };

  const dialog = (
    <div
      className={`mochi-dialog-overlay${isOpen ? ' open' : ''}`}
      onPointerDownCapture={handleOverlayPointerDown}
      onClick={handleOverlayClick}
      aria-hidden={!isOpen}
    >
      <DialogSurface
        {...rest} ref={dialogRef} title={title} titleProps={{ id: titleId }}
        className={`mochi-dialog-${type} ${className ?? ''}`} size={size} tone={tone}
        actions={renderActions()}
        closeButton={showCloseButton && (
          <button type="button" className="mochi-dialog-close" onClick={onClose} aria-label="Close dialog">
            <span aria-hidden="true">&times;</span>
          </button>
        )}
      >
          {type === 'prompt' ? (
            <>
              <div className="mochi-dialog-message">{children}</div>
              <MochiInput
                type="text"
                value={promptValue}
                onChange={(e) => onPromptChange?.(e.target.value)}
                autoFocus
                // Inline so it beats the Input's own margin-right regardless
                // of stylesheet order.
                style={{ width: '100%', marginRight: 0, boxSizing: 'border-box' }}
              />
            </>
          ) : (
            children
          )}
      </DialogSurface>
    </div>
  );

  return createPortal(dialog, document.body);
};

export default MochiDialog;
