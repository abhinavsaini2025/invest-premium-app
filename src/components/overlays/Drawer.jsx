const Drawer = ({ title, children, onClose }) => (
  <div className="fixed inset-0 z-50 flex bg-slate-950/50 p-4">
    <div className="ml-auto flex h-full w-full max-w-md flex-col overflow-hidden rounded-[32px] border border-card-border bg-white shadow-card">
      <div className="flex items-center justify-between border-b border-card-border px-6 py-5">
        <h2 className="text-lg font-semibold text-primary-text">{title}</h2>
        <button type="button" className="text-secondary-text" onClick={onClose}>
          Close
        </button>
      </div>
      <div className="flex-1 overflow-auto p-6">{children}</div>
    </div>
  </div>
)

export default Drawer
