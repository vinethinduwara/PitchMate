import { useAuth } from '../context/AuthContext';

const ROLE_LABELS = {
  player: 'Player',
  coach: 'Coach',
  selector: 'Selector',
  admin: 'Administrator',
};

const ROLE_DESCRIPTIONS = {
  player: 'View your stats, training schedules, and match fixtures.',
  coach: 'Manage training sessions, player development, and team strategy.',
  selector: 'Review player performances and manage team selections.',
  admin: 'Full access to club management, settings, and user administration.',
};

/**
 * Dashboard — protected landing page for authenticated users.
 * Displays user profile summary and role-specific welcome message.
 */
const Dashboard = () => {
  const { user } = useAuth();

  if (!user) return null;

  const initials = `${user.firstName?.[0] || ''}${user.lastName?.[0] || ''}`.toUpperCase();

  return (
    <div className="dashboard">
      <div className="dashboard-header">
        <h1>Dashboard</h1>
        <p>Welcome to PitchMate Cricket Club Management</p>
      </div>

      <div className="dashboard-grid">
        {/* Profile Card */}
        <div className="dashboard-card profile-card">
          <div className="profile-avatar">{initials}</div>
          <div className="profile-info">
            <h2>
              {user.firstName} {user.lastName}
            </h2>
            <p className="profile-email">{user.email}</p>
            <span className={`role-badge role-badge-lg role-${user.role}`}>
              {ROLE_LABELS[user.role] || user.role}
            </span>
          </div>
        </div>

        {/* Role Info Card */}
        <div className="dashboard-card">
          <h3>Your Role</h3>
          <p className="role-description">
            {ROLE_DESCRIPTIONS[user.role] ||
              'Manage your cricket club activities.'}
          </p>
        </div>

        {/* Quick Stats Placeholder Cards */}
        <div className="dashboard-card stat-card">
          <div className="stat-icon">🏏</div>
          <div className="stat-content">
            <span className="stat-value">—</span>
            <span className="stat-label">Matches Played</span>
          </div>
        </div>

        <div className="dashboard-card stat-card">
          <div className="stat-icon">📅</div>
          <div className="stat-content">
            <span className="stat-value">—</span>
            <span className="stat-label">Upcoming Fixtures</span>
          </div>
        </div>

        <div className="dashboard-card stat-card">
          <div className="stat-icon">🏆</div>
          <div className="stat-content">
            <span className="stat-value">—</span>
            <span className="stat-label">Wins This Season</span>
          </div>
        </div>

        <div className="dashboard-card stat-card">
          <div className="stat-icon">👥</div>
          <div className="stat-content">
            <span className="stat-value">—</span>
            <span className="stat-label">Team Members</span>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
