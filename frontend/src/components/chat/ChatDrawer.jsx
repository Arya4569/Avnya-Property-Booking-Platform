import React, { useState, useEffect, useRef } from "react";
import { useSelector } from "react-redux";
import { axiosInstance } from "../../utils/axios";
import toast from "react-hot-toast";
import "./Chat.css";

const ChatDrawer = ({ isOpen, onClose, property, host }) => {
  const { user, isAuthenticated } = useSelector((state) => state.user);
  const [messages, setMessages] = useState([]);
  const [conversationId, setConversationId] = useState(null);
  const [inputMsg, setInputMsg] = useState("");
  const [loading, setLoading] = useState(false);
  const [sending, setSending] = useState(false);
  const messagesEndRef = useRef(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  useEffect(() => {
    if (!isOpen || !property || !isAuthenticated) return;

    const initConversation = async () => {
      try {
        setLoading(true);
        // Start or fetch existing conversation with host
        const res = await axiosInstance.post("/v1/rent/chat/start", {
          hostId: host?._id || property.userId?._id || property.userId,
          propertyId: property._id,
        });

        if (res.data?.status === "success") {
          const conv = res.data.data;
          setConversationId(conv._id);

          // Fetch messages
          const msgRes = await axiosInstance.get(`/v1/rent/chat/${conv._id}/messages`);
          if (msgRes.data?.status === "success") {
            setMessages(msgRes.data.data);
          }
        }
      } catch (err) {
        console.error("Chat init error:", err);
      } finally {
        setLoading(false);
      }
    };

    initConversation();
  }, [isOpen, property, host, isAuthenticated]);

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  if (!isOpen) return null;

  if (!isAuthenticated) {
    return (
      <div className="chat-drawer-overlay" onClick={onClose}>
        <div className="chat-drawer-container p-4 text-center" onClick={(e) => e.stopPropagation()}>
          <span className="material-symbols-outlined display-4 text-muted mb-3">lock</span>
          <h4>Please log in to chat</h4>
          <p className="text-muted">You must be logged in to contact the host.</p>
          <button type="button" className="btn btn-success" onClick={onClose}>
            Close
          </button>
        </div>
      </div>
    );
  }

  const handleSendMessage = async (e) => {
    e.preventDefault();
    if (!inputMsg.trim() || !conversationId) return;

    const content = inputMsg.trim();
    setInputMsg("");

    try {
      setSending(true);
      const res = await axiosInstance.post("/v1/rent/chat/send", {
        conversationId,
        content,
      });

      if (res.data?.status === "success") {
        setMessages((prev) => [...prev, res.data.data]);
      }
    } catch (err) {
      toast.error(err.response?.data?.message || "Failed to send message");
    } finally {
      setSending(false);
    }
  };

  const hostName = host?.name || property.userId?.name || "Host";

  return (
    <div className="chat-drawer-overlay" onClick={onClose}>
      <div className="chat-drawer-container shadow-2xl" onClick={(e) => e.stopPropagation()}>
        {/* Header */}
        <div className="chat-header">
          <div className="d-flex align-items-center gap-3">
            <div className="chat-avatar-box">
              <span className="material-symbols-outlined">person</span>
            </div>
            <div>
              <h5 className="chat-recipient-name mb-0">{hostName}</h5>
              <div className="chat-property-sub">
                Regarding: {property.propertyName}
              </div>
            </div>
          </div>
          <button type="button" className="chat-close-btn" onClick={onClose}>
            <span className="material-symbols-outlined">close</span>
          </button>
        </div>

        {/* Message history */}
        <div className="chat-messages-body">
          {loading ? (
            <div className="chat-loading">Connecting with host...</div>
          ) : messages.length === 0 ? (
            <div className="chat-empty">
              <span className="material-symbols-outlined empty-chat-icon">forum</span>
              <p>Say hello to {hostName}! Ask about check-in details, house rules, or special requests.</p>
            </div>
          ) : (
            messages.map((msg) => {
              const isMine =
                (msg.sender?._id || msg.sender) === user?._id;
              return (
                <div
                  key={msg._id}
                  className={`chat-bubble-row ${isMine ? "mine" : "theirs"}`}
                >
                  <div className={`chat-bubble ${isMine ? "bubble-mine" : "bubble-theirs"}`}>
                    <p className="bubble-text">{msg.content}</p>
                    <span className="bubble-time">
                      {new Date(msg.createdAt).toLocaleTimeString([], {
                        hour: "2-digit",
                        minute: "2-digit",
                      })}
                    </span>
                  </div>
                </div>
              );
            })
          )}
          <div ref={messagesEndRef} />
        </div>

        {/* Input */}
        <form onSubmit={handleSendMessage} className="chat-input-bar">
          <input
            type="text"
            className="chat-input-field"
            placeholder="Type your message to the host..."
            value={inputMsg}
            onChange={(e) => setInputMsg(e.target.value)}
            disabled={sending || loading}
          />
          <button
            type="submit"
            className="chat-send-btn"
            disabled={!inputMsg.trim() || sending}
          >
            <span className="material-symbols-outlined">send</span>
          </button>
        </form>
      </div>
    </div>
  );
};

export default ChatDrawer;
