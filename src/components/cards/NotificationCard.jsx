import StatusBadge from '../display/StatusBadge.jsx'

const NotificationCard = ({ item }) => (
  <div className="rounded-[28px] border border-card-border bg-white p-5 shadow-card transition hover:bg-slate-50">
    <div className="flex items-center justify-between gap-3">
      <div>
        <h3 className="text-sm font-semibold text-primary-text">{item.title}</h3>
        <p className="mt-1 text-sm text-secondary-text">{item.description}</p>
      </div>
      <StatusBadge label={item.category} variant={item.category === 'success' ? 'success' : item.category === 'warning' ? 'warning' : item.category === 'danger' ? 'danger' : 'info'} />
    </div>
    <p className="mt-4 text-xs text-secondary-text">{item.timestamp}</p>
  </div>
)

export default NotificationCard
