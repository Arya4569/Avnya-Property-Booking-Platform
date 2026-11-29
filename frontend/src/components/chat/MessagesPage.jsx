import React, { useState, useEffect, useRef } from "react";
import { useSelector } from "react-redux";
import { axiosInstance } from "../../utils/axios";
import { useTranslation } from "../../utils/LanguageContext";
import toast from "react-hot-toast";
import "./Chat.css";

const MessagesPage = () => {
  const { user } = useSelector((state) => state.user);
  const [conversations, setConversations] = useState([]);
  const [activeConv, setActiveConv] = useState(null);
  const [messages, setMessages] = useState([]);
  const [inputMsg, setInputMsg] = useState("");
  const [loadingConvs, setLoadingConvs] = useState(true);
  const [loadingMsgs, setLoadingMsgs] = useState(false);
  const [sending, setSending] = useState(false);
  const messagesEndRef = useRef(null);
  const { t } = useTranslation();

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  useEffect(() => {
    const fetchConversations = async () => {
      try {
        setLoadingConvs(true);
        const res = await axiosInstance.get("/v1/rent/chat/conversations");
        if (res.data?.status === "success") {
          // Backend wraps array: { data: { conversations: [...] } }
          const convArray = Array.isArray(res.data.data)
            ? res.data.data
            : (res.data.data?.conversations ?? []);
          setConversations(convArray);
          if (convArray.length > 0) {
            setActiveConv(convArray[0]);
          }
        }
      } catch (err) {
        console.error("Fetch conversations error:", err);
      } finally {
        setLoadingConvs(false);
      }
    };

    fetchConversations();
  }, []);

  useEffect(() => {
    if (!activeConv) return;

    const fetchMessages = async () => {
      try {
        setLoadingMsgs(true);
        const res = await axiosInstance.get(`/v1/rent/chat/${activeConv._id}/messages`);
        if (res.data?.status === "success") {
          // Backend may wrap: { data: { messages: [...] } }
          const msgArray = Array.isArray(res.data.data)
            ? res.data.data
            : (res.data.data?.messages ?? []);
          setMessages(msgArray);
        }
      } catch (err) {
        console.error("Fetch messages error:", err);
      } finally {
        setLoadingMsgs(false);
      }
    };

    fetchMessages();
  }, [activeConv]);

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  const handleSendMessage = async (e) => {
    e.preventDefault();
    if (!inputMsg.trim() || !activeConv) return;

    const content = inputMsg.trim();
    setInputMsg("");

    try {
      setSending(true);
      const res = await axiosInstance.post("/v1/rent/chat/send", {
        conversationId: activeConv._id,
        content,
      });

      if (res.data?.status === "success") {
        setMessages((prev) => [...prev, res.data.data]);
        // Update last message in conversation list
        setConversations((prev) =>
          prev.map((c) =>
            c._id === activeConv._id
              ? { ...c, lastMessage: content, lastMessageAt: new Date() }
              : c
          )
        );
      }
    } catch (err) {
      toast.error(err.response?.data?.message || "Failed to send message");
    } finally {
      setSending(false);
    }
  };

  const getOtherParticipant = (conv) => {
    if (!conv || !conv.participants) return null;
    return conv.participants.find((p) => p._id !== user?._id) || conv.participants[0];
  };

  return (
    <div className="container py-4 messages-page-container">
      <div className="messages-layout-card shadow-sm">
        {/* Sidebar: Conversations List */}
        <div className="conversations-sidebar">
          <div className="conversations-sidebar-header">
            <h4 className="fw-bold mb-0">{t("messages")}</h4>
            <span className="badge bg-light text-dark border">
              {conversations.length} chats
            </span>
          </div>

          <div className="conversations-list">
            {loadingConvs ? (
              <div className="p-4 text-center text-muted">Loading chats...</div>
            ) : conversations.length === 0 ? (
              <div className="p-4 text-center text-muted">
                <span className="material-symbols-outlined display-6 d-block mb-2">forum</span>
                <p className="small">{t("noConversations")}</p>
              </div>
            ) : (
              conversations.map((conv) => {
                const other = getOtherParticipant(conv);
                const isSelected = activeConv?._id === conv._id;
                return (
                  <button
                    key={conv._id}
                    type="button"
                    className={`conversation-item-btn ${isSelected ? "selected" : ""}`}
                    onClick={() => setActiveConv(conv)}
                  >
                    <div className="conv-avatar">
                      {other?.avatar?.url ? (
                        <img src={other.avatar.url} alt={other.name} />
                      ) : (
                        <span className="material-symbols-outlined">person</span>
                      )}
                    </div>
                    <div className="conv-details">
                      <div className="d-flex justify-content-between align-items-baseline">
                        <strong className="conv-name">{other?.name || "AVANYA User"}</strong>
                        <span className="conv-time">
                          {conv.lastMessageAt
                            ? new Date(conv.lastMessageAt).toLocaleDateString("en-IN", {
                                month: "short",
                                day: "numeric",
                              })
                            : ""}
                        </span>
                      </div>
                      {conv.property && (
                        <div className="conv-property-tag">
                          {conv.property.propertyName}
                        </div>
                      )}
                      <div className="conv-last-msg">
                        {conv.lastMessage || "No messages yet"}
                      </div>
                    </div>
                  </button>
                );
              })
            )}
          </div>
        </div>

        {/* Main: Active Chat Window */}
        <div className="chat-window-pane">
          {activeConv ? (
            <>
              <div className="chat-window-header">
                <div className="d-flex align-items-center gap-3">
                  <div className="conv-avatar">
                    <span className="material-symbols-outlined">person</span>
                  </div>
                  <div>
                    <h5 className="fw-bold mb-0">
                      {getOtherParticipant(activeConv)?.name || "Host"}
                    </h5>
                    {activeConv.property && (
                      <span className="small text-muted">
                        Property: {activeConv.property.propertyName}
                      </span>
                    )}
                  </div>
                </div>
              </div>

              <div className="chat-window-messages">
                {loadingMsgs ? (
                  <div className="p-4 text-center text-muted">Loading messages...</div>
                ) : messages.length === 0 ? (
                  <div className="p-5 text-center text-muted">
                    <span className="material-symbols-outlined display-5 mb-2">chat</span>
                    <p>Start a conversation! Messages are safe and encrypted.</p>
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

              <form onSubmit={handleSendMessage} className="chat-window-input-bar">
                <input
                  type="text"
                  className="chat-input-field"
                  placeholder={t("typeMessage")}
                  value={inputMsg}
                  onChange={(e) => setInputMsg(e.target.value)}
                  disabled={sending || loadingMsgs}
                />
                <button
                  type="submit"
                  className="chat-send-btn"
                  disabled={!inputMsg.trim() || sending}
                >
                  <span className="material-symbols-outlined">send</span>
                </button>
              </form>
            </>
          ) : (
            <div className="chat-window-empty">
              <span className="material-symbols-outlined display-4 text-muted mb-3">forum</span>
              <h4>Select a conversation</h4>
              <p className="text-muted">Choose a chat from the sidebar to view messages.</p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default MessagesPage;
