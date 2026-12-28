import Icon from "../Icon";
import { formatDate, getShortTicketId } from "../../utils/ticketHelpers";

const LoadingState = () => (
  <div className="empty-state" role="status" aria-live="polite">
    <div className="loading-spinner" />
    <strong>Loading tickets</strong>
    <span>Getting the latest support requests...</span>
  </div>
);

const EmptyState = ({ hasSearch, hasTickets, onCreate }) => (
  <div className="empty-state">
    <div className="empty-icon"><Icon name="ticket" size={21} /></div>
    <strong>No tickets found</strong>
    <span>
      {hasSearch
        ? "Try another search term."
        : hasTickets
          ? "No tickets match this status filter."
          : "Create a ticket to get started."}
    </span>
    {!hasSearch && !hasTickets && (
      <button className="primary-button" type="button" onClick={onCreate}>
        Create your first ticket
      </button>
    )}
  </div>
);

const TicketTable = ({
  tickets,
  loading,
  hasSearch,
  totalTickets,
  updatingId,
  deletingId,
  onCreate,
  onView,
  onDelete,
  onStatusChange,
}) => {
  if (loading) return <LoadingState />;

  if (tickets.length === 0) {
    return <EmptyState hasSearch={hasSearch} hasTickets={totalTickets > 0} onCreate={onCreate} />;
  }

  return (
    <>
      <div className="table-scroll">
        <table className="tickets-table">
          <thead>
            <tr>
              <th>Ticket ID</th>
              <th>Customer</th>
              <th>Subject</th>
              <th>Priority</th>
              <th>Status</th>
              <th>Created</th>
              <th>Actions</th>
            </tr>
          </thead>
          <tbody>
            {tickets.map((ticket) => (
              <tr key={ticket._id}>
                <td>
                  <span className="ticket-id" title={ticket._id}>
                    {getShortTicketId(ticket._id)}
                  </span>
                </td>
                <td>
                  <div className="customer-cell">
                    <div className="customer-avatar">
                      {(ticket.customerName || "C").charAt(0).toUpperCase()}
                    </div>
                    <div>
                      <strong>{ticket.customerName}</strong>
                      <span>{ticket.customerEmail}</span>
                    </div>
                  </div>
                </td>
                <td>
                  <span className="subject-cell">{ticket.subject}</span>
                </td>
                <td>
                  <span className={`priority-badge ${ticket.priority?.toLowerCase()}`}>
                    <span className="priority-dot" />
                    {ticket.priority}
                  </span>
                </td>
                <td>
                  <select
                    className={`status-select ${ticket.status?.toLowerCase().replace(" ", "-")}`}
                    value={ticket.status}
                    onChange={(event) => onStatusChange(ticket._id, event.target.value)}
                    disabled={updatingId === ticket._id}
                    aria-label={`Change status for ${ticket.subject}`}
                  >
                    <option value="Open">Open</option>
                    <option value="In Progress">In Progress</option>
                    <option value="Resolved">Resolved</option>
                  </select>
                </td>
                <td className="date-cell">{formatDate(ticket.createdAt)}</td>
                <td>
                  <div className="action-buttons">
                    <button
                      className="table-action view-action"
                      type="button"
                      onClick={() => onView(ticket._id)}
                      title="View details"
                    >
                      <Icon name="eye" size={13} /> View
                    </button>
                    <button
                      className="table-action delete-action"
                      type="button"
                      onClick={() => onDelete(ticket._id)}
                      disabled={deletingId === ticket._id}
                      title="Delete ticket"
                    >
                      {deletingId === ticket._id ? (
                        "Deleting..."
                      ) : (
                        <><Icon name="trash" size={13} /> Delete</>
                      )}
                    </button>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <div className="table-footer">
        Showing {tickets.length} of {totalTickets} tickets
      </div>
    </>
  );
};

export default TicketTable;
