import express from "express";
import {
  createReport,
  getAllReports,
  updateReportStatus,
} from "../controllers/reportController.js";
import { protect, restrictTo } from "../controllers/authController.js";

const reportRouter = express.Router();

// User can report
reportRouter.post("/", protect, createReport);

// Admin moderation
reportRouter.get("/", protect, restrictTo("admin"), getAllReports);
reportRouter.patch("/:id/status", protect, restrictTo("admin"), updateReportStatus);

export { reportRouter };
