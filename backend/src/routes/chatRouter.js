import express from "express";
import {
  getConversations,
  startConversation,
  getMessages,
  sendMessage,
} from "../controllers/chatController.js";
import { protect } from "../controllers/authController.js";

const chatRouter = express.Router();

chatRouter.use(protect);

chatRouter.route("/conversations").get(getConversations);
chatRouter.route("/start").post(startConversation);
chatRouter.route("/:conversationId/messages").get(getMessages);
chatRouter.route("/send").post(sendMessage);

export { chatRouter };
