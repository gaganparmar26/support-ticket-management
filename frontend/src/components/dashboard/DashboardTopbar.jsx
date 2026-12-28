const DashboardTopbar = ({ user }) => {
  const initial = (user?.name || "A").charAt(0).toUpperCase();

  return (
    <header className="topbar">
      <div className="breadcrumb">
        Workspace <span>/</span> <strong>Dashboard</strong>
      </div>

      <div className="topbar-right">
        <span className="system-status">
          <span className="status-dot" />
          System operational
        </span>
        <div className="topbar-avatar" aria-label={`Signed in as ${user?.name || "Admin"}`}>
          {initial}
        </div>
      </div>
    </header>
  );
};

export default DashboardTopbar;
