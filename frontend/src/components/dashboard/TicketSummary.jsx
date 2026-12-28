import Icon from "../Icon";

const SUMMARY_CARDS = [
  {
    label: "Total tickets",
    key: "total",
    icon: "ticket",
    color: "blue",
    note: "All customer requests",
  },
  {
    label: "Open tickets",
    key: "open",
    icon: "clock",
    color: "orange",
    note: "Waiting for attention",
  },
  {
    label: "In progress",
    key: "inProgress",
    icon: "activity",
    color: "purple",
    note: "Currently being handled",
  },
  {
    label: "Resolved",
    key: "resolved",
    icon: "check",
    color: "green",
    note: "Successfully completed",
  },
];

const TicketSummary = ({ summary }) => (
  <section className="stats-grid" aria-label="Ticket summary">
    {SUMMARY_CARDS.map((card) => (
      <article className={`stat-card ${card.color}`} key={card.key}>
        <div className="stat-top">
          <span className="stat-label">{card.label}</span>
          <span className="stat-icon">
            <Icon name={card.icon} size={18} />
          </span>
        </div>
        <div className="stat-value">{summary[card.key]}</div>
        <div className="stat-note">{card.note}</div>
      </article>
    ))}
  </section>
);

export default TicketSummary;
