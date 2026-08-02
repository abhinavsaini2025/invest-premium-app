import { Link } from 'react-router-dom'
import PageWrapper from './PageWrapper.jsx'

const AuthLayout = ({ title, subtitle, children, backTo, backLabel = 'Back' }) => {
  return (
    <div className="min-h-screen bg-slate-50 px-4 py-8">
      <div className="relative mx-auto w-full max-w-md">
        <div className="pointer-events-none absolute -left-16 top-0 h-48 w-48 rounded-full bg-sky-200/30 blur-3xl" />
        <div className="pointer-events-none absolute -right-16 top-20 h-40 w-40 rounded-full bg-primary/15 blur-3xl" />
        <div className="relative overflow-hidden rounded-[36px] border border-white/70 bg-white/95 shadow-[0_30px_50px_rgba(15,23,42,0.12)] backdrop-blur-xl">
          <div className="relative px-6 pb-8 pt-8 sm:px-8">
            {backTo && (
              <div className="mb-5">
                <Link
                  to={backTo}
                  className="inline-flex items-center gap-2 rounded-full border border-slate-200 bg-white/90 px-3 py-2 text-sm font-medium text-primary transition hover:bg-slate-100"
                >
                  <span className="text-lg leading-none">←</span>
                  {backLabel}
                </Link>
              </div>
            )}
            <div className="rounded-[28px] border border-card-border bg-slate-50/90 p-5 shadow-sm">
              <div className="space-y-3">
                <p className="text-sm uppercase tracking-[0.3em] text-secondary-text">Invest Premium</p>
                <h1 className="text-3xl font-semibold text-primary-text">{title}</h1>
                <p className="text-sm leading-6 text-secondary-text">{subtitle}</p>
              </div>
            </div>
            <PageWrapper>
              <div className="mt-6">{children}</div>
            </PageWrapper>
          </div>
        </div>
      </div>
    </div>
  )
}

export default AuthLayout
