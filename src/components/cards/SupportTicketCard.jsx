const SupportTicketCard = ({ ticket }) => (
  <div className="rounded-[28px] border border-card-border bg-white p-5 shadow-card transition hover:bg-slate-50">
    <h3 className="text-sm font-semibold text-primary-text">{ticket.subject}</h3>
    <p className="mt-2 text-sm text-secondary-text">{ticket.latestMessage}</p>
    <div className="mt-4 flex flex-wrap items-center gap-3 text-xs text-secondary-text">
      <span className="rounded-full bg-slate-100 px-3 py-1">{ticket.category}</span>
      <span>{ticket.status}</span>
      <span>{ticket.updated}</span>
    </div>
  </div>
)

export default SupportTicketCard
