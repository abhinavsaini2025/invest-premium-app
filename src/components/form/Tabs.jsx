const Tabs = ({ tabs = [], activeTab, onChange }) => (
  <div className="flex flex-wrap gap-2 rounded-full bg-slate-100 p-1">
    {tabs.map((tab) => (
      <button
        key={tab.value}
        type="button"
        className={`rounded-full px-5 py-2 text-sm font-medium transition ${activeTab === tab.value ? 'bg-white text-primary shadow-sm' : 'text-secondary-text hover:bg-white/80'}`}
        onClick={() => onChange(tab.value)}
      >
        {tab.label}
      </button>
    ))}
  </div>
)

export default Tabs
