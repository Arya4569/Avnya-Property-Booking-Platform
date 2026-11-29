import { Conversation, Message } from "../Models/chatModel.js";
import { Property } from "../Models/propertyModel.js";
import { createNotificationInternal } from "./notificationController.js";

// GET /api/v1/rent/chat/conversations
const getConversations = async (req, res) => {
  try {
    const conversations = await Conversation.find({
      participants: req.user._id,
    })
      .populate("participants", "name email avatar")
      .populate("property", "propertyName images address price")
      .sort({ lastMessageAt: -1 });

    res.status(200).json({
      status: "success",
      results: conversations.length,
      data: { conversations },
    });
  } catch (error) {
    res.status(500).json({ status: "fail", message: error.message });
  }
};

// POST /api/v1/rent/chat/start
// Start or retrieve conversation with host
const startConversation = async (req, res) => {
  try {
    const { propertyId, initialMessage } = req.body;

    if (!propertyId) {
      return res.status(400).json({
        status: "fail",
        message: "Property ID is required to start a conversation",
      });
    }

    const property = await Property.findById(propertyId);
    if (!property) {
      return res.status(404).json({
        status: "fail",
        message: "Property not found",
      });
    }

    const hostId = property.userId;
    if (!hostId) {
      return res.status(400).json({
        status: "fail",
        message: "Host information not found for this property",
      });
    }

    if (hostId.toString() === req.user._id.toString()) {
      return res.status(400).json({
        status: "fail",
        message: "You cannot start a conversation with yourself as the host",
      });
    }

    // Look for existing conversation
    let conversation = await Conversation.findOne({
      property: propertyId,
      participants: { $all: [req.user._id, hostId] },
    })
      .populate("participants", "name email avatar")
      .populate("property", "propertyName images address price");

    if (!conversation) {
      conversation = await Conversation.create({
        participants: [req.user._id, hostId],
        property: propertyId,
        lastMessage: initialMessage || "Inquiry regarding property",
        lastMessageSender: req.user._id,
        lastMessageAt: new Date(),
      });

      conversation = await Conversation.findById(conversation._id)
        .populate("participants", "name email avatar")
        .populate("property", "propertyName images address price");
    }

    if (initialMessage && initialMessage.trim()) {
      await Message.create({
        conversationId: conversation._id,
        sender: req.user._id,
        recipient: hostId,
        content: initialMessage.trim(),
      });

      await Conversation.findByIdAndUpdate(conversation._id, {
        lastMessage: initialMessage.trim(),
        lastMessageSender: req.user._id,
        lastMessageAt: new Date(),
      });

      // Send in-app notification to host
      await createNotificationInternal({
        recipient: hostId,
        sender: req.user._id,
        title: "New Inquiry from Guest",
        message: `${req.user.name} sent you a message about ${property.propertyName}`,
        type: "new_message",
        link: `/messages?conversationId=${conversation._id}`,
        metadata: { propertyId: property._id },
      });
    }

    res.status(200).json({
      status: "success",
      data: { conversation },
    });
  } catch (error) {
    console.error("Start conversation error:", error);
    res.status(500).json({ status: "fail", message: error.message });
  }
};

// GET /api/v1/rent/chat/:conversationId/messages
const getMessages = async (req, res) => {
  try {
    const { conversationId } = req.params;

    const conversation = await Conversation.findById(conversationId);
    if (!conversation) {
      return res.status(404).json({
        status: "fail",
        message: "Conversation not found",
      });
    }

    const isParticipant = conversation.participants.some(
      (p) => p.toString() === req.user._id.toString()
    );

    if (!isParticipant) {
      return res.status(403).json({
        status: "fail",
        message: "You do not have access to this conversation",
      });
    }

    // Mark messages directed to this user as read
    await Message.updateMany(
      {
        conversationId,
        recipient: req.user._id,
        read: false,
      },
      { $set: { read: true } }
    );

    const messages = await Message.find({ conversationId })
      .populate("sender", "name avatar")
      .sort({ createdAt: 1 });

    res.status(200).json({
      status: "success",
      results: messages.length,
      data: { messages },
    });
  } catch (error) {
    res.status(500).json({ status: "fail", message: error.message });
  }
};

// POST /api/v1/rent/chat/send
const sendMessage = async (req, res) => {
  try {
    const { conversationId, content } = req.body;

    if (!conversationId || !content || !content.trim()) {
      return res.status(400).json({
        status: "fail",
        message: "Conversation ID and message content are required",
      });
    }

    const conversation = await Conversation.findById(conversationId);
    if (!conversation) {
      return res.status(404).json({
        status: "fail",
        message: "Conversation not found",
      });
    }

    const isParticipant = conversation.participants.some(
      (p) => p.toString() === req.user._id.toString()
    );

    if (!isParticipant) {
      return res.status(403).json({
        status: "fail",
        message: "You are not authorized to send messages in this conversation",
      });
    }

    const recipientId = conversation.participants.find(
      (p) => p.toString() !== req.user._id.toString()
    );

    const message = await Message.create({
      conversationId,
      sender: req.user._id,
      recipient: recipientId,
      content: content.trim(),
    });

    await Conversation.findByIdAndUpdate(conversationId, {
      lastMessage: content.trim(),
      lastMessageSender: req.user._id,
      lastMessageAt: new Date(),
    });

    const populatedMessage = await Message.findById(message._id).populate(
      "sender",
      "name avatar"
    );

    // In-app notification for recipient
    await createNotificationInternal({
      recipient: recipientId,
      sender: req.user._id,
      title: "New Message",
      message: `${req.user.name}: "${content.trim().slice(0, 60)}${
        content.length > 60 ? "..." : ""
      }"`,
      type: "new_message",
      link: `/messages?conversationId=${conversationId}`,
    });

    res.status(201).json({
      status: "success",
      data: { message: populatedMessage },
    });
  } catch (error) {
    console.error("Send message error:", error);
    res.status(500).json({ status: "fail", message: error.message });
  }
};

export {
  getConversations,
  startConversation,
  getMessages,
  sendMessage,
};
