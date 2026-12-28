export const EMPTY_TICKET_FORM = {
  customerName: "",
  customerEmail: "",
  subject: "",
  description: "",
  priority: "Medium",
};

export const TICKET_STATUSES = ["All", "Open", "In Progress", "Resolved"];

export const formatDate = (value) => {
  if (!value) return "Not available";

  const date = new Date(value);
  if (Number.isNaN(date.getTime())) return "Not available";

  return date.toLocaleDateString("en-IN", {
    day: "2-digit",
    month: "short",
    year: "numeric",
  });
};

export const getShortTicketId = (id) => {
  return id ? `#${String(id).slice(-6).toUpperCase()}` : "N/A";
};

export const getTicketSummary = (tickets) => {
  return tickets.reduce(
    (summary, ticket) => {
      summary.total += 1;

      if (ticket.status === "Open") summary.open += 1;
      if (ticket.status === "In Progress") summary.inProgress += 1;
      if (ticket.status === "Resolved") summary.resolved += 1;

      return summary;
    },
    { total: 0, open: 0, inProgress: 0, resolved: 0 },
  );
};

export const filterTickets = (tickets, status, search) => {
  const searchTerm = search.trim().toLowerCase();

  return tickets.filter((ticket) => {
    const matchesStatus = status === "All" || ticket.status === status;

    if (!matchesStatus) return false;
    if (!searchTerm) return true;

    const searchableValues = [
      ticket.customerName,
      ticket.customerEmail,
      ticket.subject,
      ticket._id,
    ];

    return searchableValues.some((value) =>
      String(value || "").toLowerCase().includes(searchTerm),
    );
  });
};
