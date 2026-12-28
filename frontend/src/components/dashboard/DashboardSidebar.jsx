import Icon from "../Icon";

const DashboardSidebar = ({ user, onLogout }) => {
  const displayName = user?.name || "Admin";
  const initial = displayName.charAt(0).toUpperCase();

  return (
    <aside className="sidebar">
      <a className="brand" href="#dashboard" aria-label="SupportDesk dashboard">
        <span className="brand-icon">S</span>
        <span>SupportDesk</span>
      </a>

      <div className="sidebar-label">WORKSPACE</div>

      <nav className="sidebar-nav" aria-label="Main navigation">
        <a className="nav-link active" href="#dashboard" aria-current="page">
          <span className="nav-icon"><Icon name="grid" size={18} /></span>
          Dashboard
        </a>
        <a className="nav-link" href="#tickets">
          <span className="nav-icon"><Icon name="ticket" size={18} /></span>
          All tickets
        </a>
      </nav>

      <div className="sidebar-bottom">
        <div className="sidebar-help">
          <div className="help-icon">?</div>
          <div>
            <strong>Need help?</strong>
            <span>Manage your support workspace.</span>
          </div>
        </div>

        <div className="profile-card">
          <div className="avatar">{initial}</div>
          <div className="profile-info">
            <strong>{displayName}</strong>
            <span>Administrator</span>
          </div>
          <button
            className="icon-button logout-icon"
            type="button"
            onClick={onLogout}
            title="Logout"
            aria-label="Logout"
          >
            <Icon name="logout" size={16} />
          </button>
        </div>
      </div>
    </aside>
  );
};

export default DashboardSidebar;
