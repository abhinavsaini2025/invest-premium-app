const Avatar = ({ src, alt, size = 44 }) => (
  <div className="overflow-hidden rounded-full border border-avatar-border bg-slate-100" style={{ width: size, height: size }}>
    {src ? <img src={src} alt={alt} className="h-full w-full object-cover" /> : <div className="flex h-full items-center justify-center text-sm text-secondary-text">{alt?.[0]}</div>}
  </div>
)

export default Avatar
