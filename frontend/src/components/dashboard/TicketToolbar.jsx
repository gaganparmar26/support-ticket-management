import Icon from "../Icon";
import { TICKET_STATUSES } from "../../utils/ticketHelpers";

const TicketToolbar = ({
  activeStatus,
  onStatusChange,
  search,
  onSearchChange,
  ticketCount,
  onRefresh,
  isRefreshing,
}) => (
  <>
    <div className="section-heading">
      <div>
        <p className="eyebrow">CUSTOMER SUPPORT</p>
        <h2>All tickets</h2>
        <p className="section-description">
          Track, manage and resolve customer requests.
        </p>
      </div>

      <button
        className="secondary-button"
        type="button"
        onClick={onRefresh}
        disabled={isRefreshing}
      >
        <Icon name="refresh" size={15} />
        {isRefreshing ? "Refreshing..." : "Refresh"}
      </button>
    </div>

    <div className="ticket-toolbar">
      <div className="filter-tabs" aria-label="Filter tickets">
        {TICKET_STATUSES.map((status) => (
          <button
            key={status}
            className={`filter-tab ${activeStatus === status ? "selected" : ""}`}
            type="button"
            onClick={() => onStatusChange(status)}
            aria-pressed={activeStatus === status}
          >
            {status}
            {status === "All" && (
              <span className="filter-count">{ticketCount}</span>
            )}
          </button>
        ))}
      </div>

      <label className="search-box">
        <span><Icon name="search" size={17} /></span>
        <input
          type="search"
          placeholder="Search tickets..."
          value={search}
          onChange={(event) => onSearchChange(event.target.value)}
          aria-label="Search tickets"
        />
      </label>
    </div>
  </>
);

export default TicketToolbar;
