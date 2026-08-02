const Modal = ({ title, children, onClose }) => (
  <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/50 p-4">
    <div className="w-full max-w-2xl rounded-[32px] border border-card-border bg-white p-6 shadow-card">
      <div className="mb-5 flex items-center justify-between">
        <h2 className="text-xl font-semibold text-primary-text">{title}</h2>
        <button type="button" className="text-secondary-text" onClick={onClose}>
          Close
        </button>
      </div>
      {children}
    </div>
  </div>
)

export default Modal
