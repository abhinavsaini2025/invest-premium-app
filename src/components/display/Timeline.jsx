const Timeline = ({ events = [] }) => (
  <div className="space-y-6">
    {events.map((event, index) => (
      <div key={index} className="flex gap-4">
        <div className="flex h-8 w-8 items-center justify-center rounded-full bg-slate-100 text-sm font-semibold text-secondary-text">{index + 1}</div>
        <div>
          <p className="text-sm font-semibold text-primary-text">{event.title}</p>
          <p className="mt-1 text-sm text-secondary-text">{event.description}</p>
        </div>
      </div>
    ))}
  </div>
)

export default Timeline
