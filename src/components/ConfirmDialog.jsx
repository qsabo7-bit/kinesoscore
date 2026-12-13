import { createPortal } from 'react-dom'
import { useFocusTrap } from '../lib/useFocusTrap'

/**
 * In-app confirm — same chrome as Groups create/join, not window.confirm.
 */
function ConfirmDialog({
  open,
  eyebrow = 'Confirm',
  title,
  body,
  confirmLabel = 'Confirm',
  cancelLabel = 'Cancel',
  danger = false,
  busy = false,
  onConfirm,
  onCancel,
}) {
  const dialogRef = useFocusTrap(Boolean(open) && !busy, () => {
    if (!busy) onCancel?.()
  })

  if (!open || typeof document === 'undefined') return null

  return createPortal(
    <div ref={dialogRef} className="confirm-modal-layer">
      <div
        className="confirm-modal-backdrop"
        aria-hidden="true"
        onClick={() => {
          if (!busy) onCancel?.()
        }}
      />
      <div
        className={`confirm-modal${danger ? ' confirm-modal-danger' : ''}`}
        role="alertdialog"
        aria-modal="true"
        aria-labelledby="ks-confirm-title"
        aria-describedby="ks-confirm-body"
      >
        {eyebrow ? (
          <p className="confirm-modal-eyebrow">{eyebrow}</p>
        ) : null}
        <p id="ks-confirm-title" className="confirm-modal-title">
          {title}
        </p>
        {body ? (
          <p id="ks-confirm-body" className="confirm-modal-body">
            {body}
          </p>
        ) : (
          <span id="ks-confirm-body" className="sr-only">
            {title}
          </span>
        )}
        <div className="confirm-actions">
          <button
            type="button"
            className="btn btn-ghost"
            disabled={busy}
            onClick={() => onCancel?.()}
          >
            {cancelLabel}
          </button>
          <button
            type="button"
            className={danger ? 'btn btn-danger' : 'btn btn-primary'}
            disabled={busy}
            onClick={() => onConfirm?.()}
          >
            {confirmLabel}
          </button>
        </div>
      </div>
    </div>,
    document.body,
  )
}

export default ConfirmDialog
