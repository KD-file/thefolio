// frontend/src/pages/AdminPage.js
import { useState, useEffect } from "react";
import API from "../api/axios";

const AdminPage = () => {
  const [users, setUsers] = useState([]);
  const [messages, setMessages] = useState([]);
  const [loading, setLoading] = useState(true);
  const [actionLoading, setActionLoading] = useState(null);
  const [message, setMessage] = useState("");
  const [activeTab, setActiveTab] = useState("members");

  useEffect(() => {
    fetchUsers();
    fetchMessages();
  }, []);

  const fetchUsers = async () => {
    try {
      const { data } = await API.get("/admin/users");
      setUsers(data);
    } catch (err) {
      console.error("Failed to fetch users:", err);
      setMessage("Failed to load users");
    } finally {
      setLoading(false);
    }
  };

  const fetchMessages = async () => {
    try {
      const { data } = await API.get("/contact/messages");
      setMessages(data);
    } catch (err) {
      console.error("Failed to fetch messages:", err);
    }
  };

  const toggleStatus = async (userId, currentStatus) => {
    if (
      window.confirm(
        `Are you sure you want to ${
          currentStatus === "active" ? "deactivate" : "activate"
        } this user?`
      )
    ) {
      setActionLoading(userId);
      try {
        const { data } = await API.put(`/admin/users/${userId}/status`);
        setUsers(users.map((u) => (u._id === userId ? data.user : u)));
        setMessage(
          `User ${
            currentStatus === "active" ? "deactivated" : "activated"
          } successfully!`
        );
        setTimeout(() => setMessage(""), 3000);
      } catch (err) {
        console.error("Failed to toggle status:", err);
        setMessage(
          err.response?.data?.message || "Failed to update user status"
        );
        setTimeout(() => setMessage(""), 3000);
      } finally {
        setActionLoading(null);
      }
    }
  };

  const markAsRead = async (messageId) => {
    try {
      await API.put(`/contact/messages/${messageId}/read`);
      setMessages(
        messages.map((m) =>
          m._id === messageId ? { ...m, status: "read" } : m
        )
      );
    } catch (err) {
      console.error("Failed to mark message as read:", err);
    }
  };

  const deleteMessage = async (messageId) => {
    if (window.confirm("Are you sure you want to delete this message?")) {
      try {
        await API.delete(`/contact/messages/${messageId}`);
        setMessages(messages.filter((m) => m._id !== messageId));
        setMessage("Message deleted successfully!");
        setTimeout(() => setMessage(""), 3000);
      } catch (err) {
        console.error("Failed to delete message:", err);
        setMessage("Failed to delete message");
        setTimeout(() => setMessage(""), 3000);
      }
    }
  };

  if (loading) {
    return (
      <main>
        <section className="section">
          <p>Loading admin dashboard...</p>
        </section>
      </main>
    );
  }

  return (
    <main
      style={{ minHeight: "100vh", display: "flex", flexDirection: "column" }}
    >
      <section className="section" style={{ flex: 1 }}>
        <h1>Admin Dashboard</h1>
        <p style={{ marginBottom: "30px", color: "var(--muted-text)" }}>
          Manage members and contact messages
        </p>

        {/* Tab Navigation */}
        <div
          style={{
            display: "flex",
            gap: "10px",
            marginBottom: "30px",
            borderBottom: "1px solid #334155",
            paddingBottom: "10px",
          }}
        >
          <button
            onClick={() => setActiveTab("members")}
            style={{
              padding: "10px 20px",
              background:
                activeTab === "members" ? "var(--accent-color)" : "transparent",
              color: activeTab === "members" ? "white" : "var(--text-color)",
              border: "none",
              borderRadius: "5px",
              cursor: "pointer",
            }}
          >
            Members ({users.length})
          </button>
          <button
            onClick={() => setActiveTab("messages")}
            style={{
              padding: "10px 20px",
              background:
                activeTab === "messages"
                  ? "var(--accent-color)"
                  : "transparent",
              color: activeTab === "messages" ? "white" : "var(--text-color)",
              border: "none",
              borderRadius: "5px",
              cursor: "pointer",
            }}
          >
            Messages ({messages.filter((m) => m.status === "unread").length}{" "}
            unread)
          </button>
        </div>

        {message && (
          <div
            style={{
              background: message.includes("success")
                ? "rgba(16, 185, 129, 0.2)"
                : "rgba(220, 38, 38, 0.2)",
              color: message.includes("success") ? "#10b981" : "#dc2626",
              padding: "10px",
              borderRadius: "5px",
              marginBottom: "20px",
              textAlign: "center",
            }}
          >
            {message}
          </div>
        )}

        {/* Members Tab */}
        {activeTab === "members" && (
          <>
            <h2>Members List</h2>
            <p
              style={{
                marginBottom: "15px",
                fontSize: "0.9rem",
                color: "var(--muted-text)",
              }}
            >
              Total members: {users.length}
            </p>

            <table style={{ width: "100%", borderCollapse: "collapse" }}>
              <thead>
                <tr style={{ borderBottom: "2px solid var(--accent-color)" }}>
                  <th style={{ padding: "12px", textAlign: "left" }}>Name</th>
                  <th style={{ padding: "12px", textAlign: "left" }}>Email</th>
                  <th style={{ padding: "12px", textAlign: "left" }}>Status</th>
                  <th style={{ padding: "12px", textAlign: "left" }}>
                    Member Since
                  </th>
                  <th style={{ padding: "12px", textAlign: "left" }}>Action</th>
                </tr>
              </thead>
              <tbody>
                {users.length === 0 ? (
                  <tr>
                    <td
                      colSpan="5"
                      style={{ padding: "40px", textAlign: "center" }}
                    >
                      No members found
                    </td>
                  </tr>
                ) : (
                  users.map((user) => (
                    <tr
                      key={user._id}
                      style={{ borderBottom: "1px solid #334155" }}
                    >
                      <td style={{ padding: "12px" }}>
                        <div
                          style={{
                            display: "flex",
                            alignItems: "center",
                            gap: "10px",
                          }}
                        >
                          <div
                            style={{
                              width: "32px",
                              height: "32px",
                              borderRadius: "50%",
                              overflow: "hidden",
                              background: "#334155",
                            }}
                          >
                            <img
                              src={
                                user.profilePic
                                  ? `http://localhost:5000/uploads/${user.profilePic}`
                                  : "/assets/default-avatar.png"
                              }
                              alt={user.name}
                              style={{
                                width: "100%",
                                height: "100%",
                                objectFit: "cover",
                              }}
                            />
                          </div>
                          <strong>{user.name}</strong>
                        </div>
                      </td>
                      <td style={{ padding: "12px" }}>{user.email}</td>
                      <td style={{ padding: "12px" }}>
                        <span
                          style={{
                            background:
                              user.status === "active" ? "#10b981" : "#6b7280",
                            padding: "4px 12px",
                            borderRadius: "20px",
                            fontSize: "0.8rem",
                            fontWeight: "bold",
                            color: "white",
                          }}
                        >
                          {user.status === "active" ? "Active" : "Inactive"}
                        </span>
                      </td>
                      <td style={{ padding: "12px" }}>
                        {new Date(user.createdAt).toLocaleDateString()}
                      </td>
                      <td style={{ padding: "12px" }}>
                        <button
                          onClick={() => toggleStatus(user._id, user.status)}
                          disabled={actionLoading === user._id}
                          className="theme-toggle"
                          style={{
                            background:
                              user.status === "active" ? "#dc2626" : "#10b981",
                            padding: "6px 12px",
                            fontSize: "0.85rem",
                          }}
                        >
                          {actionLoading === user._id
                            ? "Processing..."
                            : user.status === "active"
                            ? "Deactivate"
                            : "Activate"}
                        </button>
                      </td>
                    </tr>
                  ))
                )}
              </tbody>
            </table>
          </>
        )}

        {/* Messages Tab */}
        {activeTab === "messages" && (
          <>
            <h2>Contact Messages</h2>
            <p
              style={{
                marginBottom: "15px",
                fontSize: "0.9rem",
                color: "var(--muted-text)",
              }}
            >
              Messages from visitors and members
            </p>

            {messages.length === 0 ? (
              <p style={{ textAlign: "center", padding: "40px" }}>
                No messages yet
              </p>
            ) : (
              <div>
                {messages.map((msg) => (
                  <div
                    key={msg._id}
                    style={{
                      background:
                        msg.status === "unread"
                          ? "rgba(56, 189, 248, 0.1)"
                          : "transparent",
                      border: "1px solid #334155",
                      borderRadius: "10px",
                      padding: "15px",
                      marginBottom: "15px",
                    }}
                  >
                    <div
                      style={{
                        display: "flex",
                        justifyContent: "space-between",
                        alignItems: "start",
                        flexWrap: "wrap",
                        marginBottom: "10px",
                      }}
                    >
                      <div>
                        <strong style={{ fontSize: "1.1rem" }}>
                          {msg.name}
                        </strong>
                        <span
                          style={{
                            marginLeft: "10px",
                            color: "var(--muted-text)",
                          }}
                        >
                          &lt;{msg.email}&gt;
                        </span>
                      </div>
                      <div>
                        {msg.status === "unread" && (
                          <span
                            style={{
                              background: "var(--accent-color)",
                              padding: "2px 8px",
                              borderRadius: "12px",
                              fontSize: "0.7rem",
                              marginRight: "10px",
                            }}
                          >
                            NEW
                          </span>
                        )}
                        <span
                          style={{
                            color: "var(--muted-text)",
                            fontSize: "0.85rem",
                          }}
                        >
                          {new Date(msg.createdAt).toLocaleString()}
                        </span>
                      </div>
                    </div>
                    <p style={{ margin: "10px 0", lineHeight: "1.5" }}>
                      {msg.message}
                    </p>
                    <div
                      style={{
                        display: "flex",
                        gap: "10px",
                        marginTop: "10px",
                      }}
                    >
                      {msg.status === "unread" && (
                        <button
                          onClick={() => markAsRead(msg._id)}
                          className="theme-toggle"
                          style={{ padding: "5px 12px", fontSize: "0.8rem" }}
                        >
                          Mark as Read
                        </button>
                      )}
                      <button
                        onClick={() => deleteMessage(msg._id)}
                        style={{
                          background: "#dc2626",
                          color: "white",
                          border: "none",
                          padding: "5px 12px",
                          borderRadius: "5px",
                          cursor: "pointer",
                          fontSize: "0.8rem",
                        }}
                      >
                        Delete
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </>
        )}
      </section>

      <footer>
        <p>Contact: example@email.com | © 2026 My Gaming World</p>
      </footer>
    </main>
  );
};

export default AdminPage;
