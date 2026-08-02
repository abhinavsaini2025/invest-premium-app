const Pagination = ({ page = 1, totalPages = 4, onPageChange }) => (
  <div className="inline-flex items-center gap-2 rounded-3xl border border-card-border bg-white p-2">
    <button type="button" className="rounded-2xl px-3 py-2 text-sm text-secondary-text transition hover:bg-slate-100" onClick={() => onPageChange(page - 1)} disabled={page <= 1}>
      Previous
    </button>
    <span className="px-3 text-sm text-primary-text">{page} of {totalPages}</span>
    <button type="button" className="rounded-2xl px-3 py-2 text-sm text-secondary-text transition hover:bg-slate-100" onClick={() => onPageChange(page + 1)} disabled={page >= totalPages}>
      Next
    </button>
  </div>
)

export default Pagination
