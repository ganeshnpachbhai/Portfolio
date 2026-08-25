import React, { useState, useEffect, useMemo } from "react";
import {
  getContactMessages,
  updateContactMessage,
  deleteContactMessage,
} from "../../services/portfolioService";
import { useToast } from "../../context/ToastContext";
import ConfirmDialog from "../../components/admin/ConfirmDialog";
import Loading from "../../components/Loading";
import ErrorState from "../../components/ErrorState";
import {
  Mail,
  MailOpen,
  Trash2,
  Search,
  Eye,
  X,
  Clock,
  Send,
  CheckCircle,
} from "lucide-react";

const AdminMessages = () => {
  const [messages, setMessages] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [search, setSearch] = useState("");
  const [filterStatus, setFilterStatus] = useState("all"); // all | unread | read

  const [selectedMessage, setSelectedMessage] = useState(null);
  const [detailModalOpen, setDetailModalOpen] = useState(false);

  const [deleteDialogOpen, setDeleteDialogOpen] = useState(false);
  const [messageToDelete, setMessageToDelete] = useState(null);
  const [deleting, setDeleting] = useState(false);

  const { showSuccess, showError } = useToast();

  const loadMessages = async () => {
    setLoading(true);
    setError("");
    try {
      const data = await getContactMessages();
      setMessages(data || []);
    } catch (err) {
      console.error("Messages load error:", err);
      setError("Failed to load contact messages.");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadMessages();
  }, []);

  const filteredMessages = useMemo(() => {
    return messages.filter((msg) => {
      const matchesSearch =
        msg.name.toLowerCase().includes(search.toLowerCase()) ||
        msg.email.toLowerCase().includes(search.toLowerCase()) ||
        msg.subject.toLowerCase().includes(search.toLowerCase()) ||
        msg.message.toLowerCase().includes(search.toLowerCase());

      if (filterStatus === "unread") return matchesSearch && !msg.is_read;
      if (filterStatus === "read") return matchesSearch && msg.is_read;
      return matchesSearch;
    });
  }, [messages, search, filterStatus]);

  const handleViewMessage = async (msg) => {
    setSelectedMessage(msg);
    setDetailModalOpen(true);

    // If message is unread, automatically mark as read
    if (!msg.is_read) {
      try {
        await updateContactMessage(msg.id, { is_read: true });
        setMessages((prev) =>
          prev.map((m) => (m.id === msg.id ? { ...m, is_read: true } : m))
        );
      } catch (err) {
        console.error("Failed to mark message as read:", err);
      }
    }
  };

  const handleToggleReadStatus = async (msg) => {
    const newStatus = !msg.is_read;
    try {
      await updateContactMessage(msg.id, { is_read: newStatus });
      showSuccess(newStatus ? "Marked as read." : "Marked as unread.");
      setMessages((prev) =>
        prev.map((m) => (m.id === msg.id ? { ...m, is_read: newStatus } : m))
      );
      if (selectedMessage?.id === msg.id) {
        setSelectedMessage((prev) => ({ ...prev, is_read: newStatus }));
      }
    } catch (err) {
      console.error("Status update error:", err);
      showError("Failed to update message status.");
    }
  };

  const handleDeleteConfirm = async () => {
    if (!messageToDelete) return;
    setDeleting(true);
    try {
      await deleteContactMessage(messageToDelete.id);
      showSuccess("Contact message deleted.");
      setDeleteDialogOpen(false);
      if (selectedMessage?.id === messageToDelete.id) {
        setDetailModalOpen(false);
        setSelectedMessage(null);
      }
      setMessageToDelete(null);
      loadMessages();
    } catch (err) {
      console.error("Message delete error:", err);
      showError("Failed to delete message.");
    } finally {
      setDeleting(false);
    }
  };

  if (loading) return <Loading type="default" count={3} />;
  if (error) return <ErrorState message={error} onRetry={loadMessages} />;

  return (
    <div className="admin-page-container">
      <div className="admin-page-header">
        <div>
          <h1 className="admin-page-title">Contact Inquiries</h1>
          <p className="admin-page-subtitle">View, manage, and respond to incoming user messages</p>
        </div>
      </div>

      <div className="admin-content-card">
        <div className="table-controls">
          <div className="table-search">
            <Search size={18} className="search-icon" />
            <input
              type="text"
              placeholder="Search messages by name, email, or subject..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
            />
          </div>

          <div className="filter-tabs filter-tabs-sm">
            <button
              type="button"
              className={`filter-tab ${filterStatus === "all" ? "active" : ""}`}
              onClick={() => setFilterStatus("all")}
            >
              All ({messages.length})
            </button>
            <button
              type="button"
              className={`filter-tab ${filterStatus === "unread" ? "active" : ""}`}
              onClick={() => setFilterStatus("unread")}
            >
              Unread ({messages.filter((m) => !m.is_read).length})
            </button>
            <button
              type="button"
              className={`filter-tab ${filterStatus === "read" ? "active" : ""}`}
              onClick={() => setFilterStatus("read")}
            >
              Read ({messages.filter((m) => m.is_read).length})
            </button>
          </div>
        </div>

        {filteredMessages.length === 0 ? (
          <div className="empty-state">
            <p>No contact messages found.</p>
          </div>
        ) : (
          <div className="table-responsive">
            <table className="admin-table">
              <thead>
                <tr>
                  <th>Status</th>
                  <th>Sender</th>
                  <th>Subject</th>
                  <th>Received</th>
                  <th>Actions</th>
                </tr>
              </thead>
              <tbody>
                {filteredMessages.map((msg) => (
                  <tr key={msg.id} className={!msg.is_read ? "tr-unread" : ""}>
                    <td>
                      {msg.is_read ? (
                        <span className="status-badge badge-read">
                          <MailOpen size={12} />
                          <span>Read</span>
                        </span>
                      ) : (
                        <span className="status-badge badge-unread">
                          <Mail size={12} />
                          <span>Unread</span>
                        </span>
                      )}
                    </td>
                    <td>
                      <div className="table-title-cell">
                        <span className="font-semibold">{msg.name}</span>
                        <span className="text-muted text-xs">{msg.email}</span>
                      </div>
                    </td>
                    <td className="font-medium">{msg.subject}</td>
                    <td>
                      <span className="overview-date">
                        <Clock size={12} />
                        <span>{new Date(msg.created_at).toLocaleString()}</span>
                      </span>
                    </td>
                    <td>
                      <div className="table-actions">
                        <button
                          type="button"
                          className="btn-icon"
                          onClick={() => handleViewMessage(msg)}
                          title="View Message Detail"
                        >
                          <Eye size={16} />
                        </button>
                        <button
                          type="button"
                          className="btn-icon"
                          onClick={() => handleToggleReadStatus(msg)}
                          title={msg.is_read ? "Mark as Unread" : "Mark as Read"}
                        >
                          {msg.is_read ? <Mail size={16} /> : <MailOpen size={16} />}
                        </button>
                        <button
                          type="button"
                          className="btn-icon btn-icon-danger"
                          onClick={() => {
                            setMessageToDelete(msg);
                            setDeleteDialogOpen(true);
                          }}
                          title="Delete Message"
                        >
                          <Trash2 size={16} />
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>

      {/* Message Detail Modal */}
      {detailModalOpen && selectedMessage && (
        <div className="modal-overlay">
          <div className="modal-card">
            <div className="modal-header">
              <div className="flex-items-center gap-2">
                <h3>Message Details</h3>
                {!selectedMessage.is_read ? (
                  <span className="status-badge badge-unread">Unread</span>
                ) : (
                  <span className="status-badge badge-read">Read</span>
                )}
              </div>
              <button
                type="button"
                className="modal-close"
                onClick={() => setDetailModalOpen(false)}
              >
                <X size={18} />
              </button>
            </div>

            <div className="modal-body msg-detail-body">
              <div className="msg-meta-box">
                <div>
                  <span className="text-muted text-xs block">FROM</span>
                  <strong className="text-lg">{selectedMessage.name}</strong>
                  <span className="text-secondary text-sm block">
                    {selectedMessage.email}
                  </span>
                </div>
                <div className="text-right">
                  <span className="text-muted text-xs block">DATE</span>
                  <span className="text-sm">
                    {new Date(selectedMessage.created_at).toLocaleString()}
                  </span>
                </div>
              </div>

              <div className="msg-subject-box mt-4">
                <span className="text-muted text-xs block">SUBJECT</span>
                <h4 className="text-base font-semibold">
                  {selectedMessage.subject}
                </h4>
              </div>

              <div className="msg-content-box mt-4">
                <span className="text-muted text-xs block mb-2">MESSAGE BODY</span>
                <div className="msg-text-paragraph">
                  {selectedMessage.message}
                </div>
              </div>

              <div className="modal-actions mt-6">
                <a
                  href={`mailto:${selectedMessage.email}?subject=Re: ${encodeURIComponent(selectedMessage.subject)}`}
                  className="btn btn-primary"
                >
                  <Send size={16} />
                  <span>Reply via Email</span>
                </a>

                <button
                  type="button"
                  className="btn btn-outline"
                  onClick={() => handleToggleReadStatus(selectedMessage)}
                >
                  {selectedMessage.is_read ? "Mark as Unread" : "Mark as Read"}
                </button>

                <button
                  type="button"
                  className="btn btn-outline btn-danger-outline"
                  onClick={() => {
                    setMessageToDelete(selectedMessage);
                    setDeleteDialogOpen(true);
                  }}
                >
                  Delete
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Delete Confirmation */}
      <ConfirmDialog
        isOpen={deleteDialogOpen}
        title="Delete Message?"
        message={`Are you sure you want to delete message from "${messageToDelete?.name}"?`}
        onConfirm={handleDeleteConfirm}
        onClose={() => setDeleteDialogOpen(false)}
        isLoading={deleting}
      />
    </div>
  );
};

export default AdminMessages;
