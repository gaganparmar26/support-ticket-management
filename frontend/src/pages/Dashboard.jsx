import { useCallback, useEffect, useMemo, useState } from "react";
import { useAuth } from "../context/auth";
import Icon from "../components/Icon";
import {
  createTicket,
  deleteTicket,
  getTicketById,
  getTickets,
  updateTicket,
} from "../services/api";
import DashboardSidebar from "../components/dashboard/DashboardSidebar";
import DashboardTopbar from "../components/dashboard/DashboardTopbar";
import TicketDetailsModal from "../components/dashboard/TicketDetailsModal";
import TicketFormModal from "../components/dashboard/TicketFormModal";
import TicketSummary from "../components/dashboard/TicketSummary";
import TicketTable from "../components/dashboard/TicketTable";
import TicketToolbar from "../components/dashboard/TicketToolbar";
import { filterTickets, getTicketSummary } from "../utils/ticketHelpers";

const Dashboard = () => {
  const { user, logout } = useAuth();

  const [tickets, setTickets] = useState([]);
  const [activeStatus, setActiveStatus] = useState("All");
  const [search, setSearch] = useState("");
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [selectedTicket, setSelectedTicket] = useState(null);
  const [isFormOpen, setIsFormOpen] = useState(false);
  const [isSaving, setIsSaving] = useState(false);
  const [updatingId, setUpdatingId] = useState("");
  const [deletingId, setDeletingId] = useState("");

  const requestTickets = useCallback(() => getTickets("All"), []);

  const refreshTickets = useCallback(async ({ showLoader = false } = {}) => {
    if (showLoader) setLoading(true);
    setError("");

    try {
      const response = await requestTickets();
      setTickets(response.data || []);
    } catch (requestError) {
      setError(requestError.message || "Unable to load tickets.");
    } finally {
      setLoading(false);
    }
  }, [requestTickets]);

  useEffect(() => {
    let isActive = true;

    requestTickets()
      .then((response) => {
        if (isActive) setTickets(response.data || []);
      })
      .catch((requestError) => {
        if (isActive) {
          setError(requestError.message || "Unable to load tickets.");
        }
      })
      .finally(() => {
        if (isActive) setLoading(false);
      });

    return () => {
      isActive = false;
    };
  }, [requestTickets]);

  useEffect(() => {
    const handleEscape = (event) => {
      if (event.key !== "Escape") return;

      if (isFormOpen && !isSaving) {
        setIsFormOpen(false);
      } else if (selectedTicket) {
        setSelectedTicket(null);
      }
    };

    window.addEventListener("keydown", handleEscape);
    return () => window.removeEventListener("keydown", handleEscape);
  }, [isFormOpen, isSaving, selectedTicket]);

  const summary = useMemo(() => getTicketSummary(tickets), [tickets]);
  const visibleTickets = useMemo(
    () => filterTickets(tickets, activeStatus, search),
    [tickets, activeStatus, search],
  );

  const handleCreateTicket = async (ticketData) => {
    try {
      setIsSaving(true);
      setError("");
      await createTicket(ticketData);
      setIsFormOpen(false);
      await refreshTickets({ showLoader: true });
    } catch (requestError) {
      setError(requestError.message || "Unable to create ticket.");
    } finally {
      setIsSaving(false);
    }
  };

  const handleStatusChange = async (ticketId, status) => {
    try {
      setUpdatingId(ticketId);
      setError("");
      await updateTicket(ticketId, { status });
      await refreshTickets();
    } catch (requestError) {
      setError(requestError.message || "Unable to update ticket.");
    } finally {
      setUpdatingId("");
    }
  };

  const handleDeleteTicket = async (ticketId) => {
    const shouldDelete = window.confirm(
      "Are you sure you want to delete this ticket?",
    );

    if (!shouldDelete) return;

    try {
      setDeletingId(ticketId);
      setError("");
      await deleteTicket(ticketId);

      if (selectedTicket?._id === ticketId) {
        setSelectedTicket(null);
      }

      await refreshTickets();
    } catch (requestError) {
      setError(requestError.message || "Unable to delete ticket.");
    } finally {
      setDeletingId("");
    }
  };

  const handleViewTicket = async (ticketId) => {
    try {
      setError("");
      const response = await getTicketById(ticketId);
      setSelectedTicket(response.data);
    } catch (requestError) {
      setError(requestError.message || "Unable to load ticket details.");
    }
  };

  const openCreateForm = () => {
    setError("");
    setIsFormOpen(true);
  };

  return (
    <div className="app-shell">
      <DashboardSidebar user={user} onLogout={logout} />

      <main className="main-area" id="dashboard">
        <DashboardTopbar user={user} />

        <div className="dashboard-content">
          <section className="welcome-section">
            <div>
              <p className="eyebrow">OVERVIEW</p>
              <h1>Good to see you, {user?.name || "Admin"}.</h1>
              <p className="welcome-subtitle">
                Here is what is happening with your support tickets today.
              </p>
            </div>

            <button
              className="primary-button"
              type="button"
              onClick={openCreateForm}
            >
              <Icon name="plus" size={16} /> Create ticket
            </button>
          </section>

          {error && !isFormOpen && (
            <div className="error-banner" role="alert">
              <span>{error}</span>
              <button
                type="button"
                onClick={() => setError("")}
                aria-label="Dismiss error"
              >
                ×
              </button>
            </div>
          )}

          <TicketSummary summary={summary} />

          <section className="tickets-section" id="tickets">
            <TicketToolbar
              activeStatus={activeStatus}
              onStatusChange={setActiveStatus}
              search={search}
              onSearchChange={setSearch}
              ticketCount={tickets.length}
              onRefresh={() => refreshTickets({ showLoader: true })}
              isRefreshing={loading}
            />

            <div className="table-card">
              <TicketTable
                tickets={visibleTickets}
                loading={loading}
                hasSearch={Boolean(search.trim())}
                totalTickets={tickets.length}
                updatingId={updatingId}
                deletingId={deletingId}
                onCreate={openCreateForm}
                onView={handleViewTicket}
                onDelete={handleDeleteTicket}
                onStatusChange={handleStatusChange}
              />
            </div>
          </section>

          <footer className="dashboard-footer">
            <span>SupportDesk</span>
            <span>Support made simple.</span>
          </footer>
        </div>
      </main>

      {isFormOpen && (
        <TicketFormModal
          onClose={() => setIsFormOpen(false)}
          onSubmit={handleCreateTicket}
          isSaving={isSaving}
          error={error}
        />
      )}

      {selectedTicket && (
        <TicketDetailsModal
          ticket={selectedTicket}
          onClose={() => setSelectedTicket(null)}
        />
      )}
    </div>
  );
};

export default Dashboard;
