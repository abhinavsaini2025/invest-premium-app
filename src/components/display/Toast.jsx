const Toast = ({ message }) => (
  <div className="fixed right-4 top-20 z-50 rounded-3xl border border-card-border bg-white px-5 py-4 shadow-card">
    <p className="text-sm text-primary-text">{message}</p>
  </div>
)

export default Toast
