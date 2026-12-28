import { formatDate, getShortTicketId } from "../../utils/ticketHelpers";

const TicketDetailsModal = ({ ticket, onClose }) => {
  const handleBackdropClick = (event) => {
    if (event.target === event.currentTarget) onClose();
  };

  return (
    <div className="modal-backdrop" onMouseDown={handleBackdropClick}>
      <section
        className="modal-card details-modal"
        role="dialog"
        aria-modal="true"
        aria-labelledby="details-title"
      >
        <div className="modal-heading">
          <div>
            <p className="eyebrow">TICKET DETAILS</p>
            <h2 id="details-title">{ticket.subject}</h2>
            <span className="ticket-id">{getShortTicketId(ticket._id)}</span>
          </div>
          <button
            className="modal-close"
            type="button"
            onClick={onClose}
            aria-label="Close"
          >
            ×
          </button>
        </div>

        <div className="details-grid">
          <div className="detail-item">
            <span>Customer name</span>
            <strong>{ticket.customerName}</strong>
          </div>
          <div className="detail-item">
            <span>Email address</span>
            <strong>{ticket.customerEmail}</strong>
          </div>
          <div className="detail-item">
            <span>Priority</span>
            <strong>{ticket.priority}</strong>
          </div>
          <div className="detail-item">
            <span>Status</span>
            <strong>{ticket.status}</strong>
          </div>
          <div className="detail-item">
            <span>Created date</span>
            <strong>{formatDate(ticket.createdAt)}</strong>
          </div>
          <div className="detail-item">
            <span>Last updated</span>
            <strong>{formatDate(ticket.updatedAt)}</strong>
          </div>
        </div>

        <div className="description-panel">
          <span>Description</span>
          <p>{ticket.description}</p>
        </div>

        <div className="modal-actions">
          <button className="secondary-button" type="button" onClick={onClose}>
            Close
          </button>
        </div>
      </section>
    </div>
  );
};

export default TicketDetailsModal;
