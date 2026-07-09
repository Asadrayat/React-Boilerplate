import { useEffect } from 'react'
import { createPortal } from 'react-dom'
import './Modal.css'

/**
 * Modal — an accessible overlay dialog rendered via a portal into `document.body`.
 *
 * Closes on Escape, overlay click, or the close button. Locks body scroll
 * while open. Rendering is controlled entirely by `isOpen` — mount it once
 * and toggle the prop rather than conditionally rendering `<Modal>` itself.
 *
 * @param {object} props
 * @param {boolean} props.isOpen - Whether the modal is visible.
 * @param {() => void} props.onClose - Called when the user requests to close.
 * @param {string} [props.title] - Optional heading rendered in the modal header.
 * @param {import('react').ReactNode} props.children - Modal body content.
 *
 * @example
 * const [open, setOpen] = useState(false)
 *
 * <Button onClick={() => setOpen(true)}>Open modal</Button>
 * <Modal isOpen={open} onClose={() => setOpen(false)} title="Confirm">
 *   <p>Are you sure?</p>
 * </Modal>
 */
function Modal({ isOpen, onClose, title, children }) {
  useEffect(() => {
    if (!isOpen) return

    const handleKeyDown = (event) => {
      if (event.key === 'Escape') onClose()
    }

    document.addEventListener('keydown', handleKeyDown)
    document.body.style.overflow = 'hidden'

    return () => {
      document.removeEventListener('keydown', handleKeyDown)
      document.body.style.overflow = ''
    }
  }, [isOpen, onClose])

  if (!isOpen) return null

  return createPortal(
    <div className="modal__overlay" onClick={onClose}>
      <div
        className="modal"
        role="dialog"
        aria-modal="true"
        aria-labelledby={title ? 'modal-title' : undefined}
        onClick={(event) => event.stopPropagation()}
      >
        <div className="modal__header">
          {title && (
            <h2 id="modal-title" className="modal__title">
              {title}
            </h2>
          )}
          <button
            type="button"
            className="modal__close"
            onClick={onClose}
            aria-label="Close modal"
          >
            &times;
          </button>
        </div>
        <div className="modal__body">{children}</div>
      </div>
    </div>,
    document.body,
  )
}

export default Modal
