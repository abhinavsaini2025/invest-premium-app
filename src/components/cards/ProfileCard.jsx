import Avatar from '../display/Avatar.jsx'

const ProfileCard = ({ user }) => (
  <div className="rounded-[28px] border border-card-border bg-white p-6 shadow-card">
    <div className="flex items-center gap-4">
      <Avatar src={user.avatar} alt={user.name} />
      <div>
        <p className="text-lg font-semibold text-primary-text">{user.name}</p>
        <p className="text-sm text-secondary-text">{user.email}</p>
      </div>
    </div>
  </div>
)

export default ProfileCard
