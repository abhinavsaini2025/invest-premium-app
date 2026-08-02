import { FaBell, FaQuestionCircle } from 'react-icons/fa'

const Header = ({ user }) => (
  <header className="sticky top-0 z-30 border-b border-card-border bg-white/95 backdrop-blur-xl">
    <div className="mx-auto flex max-w-md items-center justify-between gap-3 px-4 py-4">
      <div>
        <p className="text-sm text-secondary-text">Good morning,</p>
        <h1 className="text-2xl font-semibold text-primary-text">{user.name}</h1>
      </div>
      <div className="flex items-center gap-3">
        <button className="rounded-2xl border border-card-border bg-white p-3 text-secondary-text transition hover:border-primary hover:text-primary" aria-label="Notifications">
          <FaBell />
        </button>
        <button className="rounded-2xl border border-card-border bg-white p-3 text-secondary-text transition hover:border-primary hover:text-primary" aria-label="Help">
          <FaQuestionCircle />
        </button>
        <div className="h-11 w-11 overflow-hidden rounded-3xl bg-slate-100">
          <img src={user.avatar} alt="User avatar" className="h-full w-full object-cover" />
        </div>
      </div>
    </div>
  </header>
)

export default Header
