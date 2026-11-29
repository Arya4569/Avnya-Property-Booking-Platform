import { Report } from "../Models/reportModel.js";
import { Property } from "../Models/propertyModel.js";
import { createNotificationInternal } from "./notificationController.js";

// POST /api/v1/rent/reports
// Submit a property report
const createReport = async (req, res) => {
  try {
    const { propertyId, reason, description } = req.body;

    if (!propertyId || !reason) {
      return res.status(400).json({
        status: "fail",
        message: "Property ID and reason are required",
      });
    }

    const property = await Property.findById(propertyId);
    if (!property) {
      return res.status(404).json({
        status: "fail",
        message: "Property not found",
      });
    }

    const report = await Report.create({
      property: propertyId,
      reporter: req.user._id,
      reason,
      description: description ? description.trim() : "",
      status: "Pending",
    });

    res.status(201).json({
      status: "success",
      message: "Report submitted successfully. Our trust & safety team will review it.",
      data: { report },
    });
  } catch (error) {
    console.error("Create report error:", error);
    res.status(500).json({ status: "fail", message: error.message });
  }
};

// GET /api/v1/rent/reports
// Admin: Get all reports
const getAllReports = async (req, res) => {
  try {
    const { status } = req.query;
    const filter = {};
    if (status && status !== "All") {
      filter.status = status;
    }

    const reports = await Report.find(filter).sort({ createdAt: -1 });

    res.status(200).json({
      status: "success",
      results: reports.length,
      data: { reports },
    });
  } catch (error) {
    res.status(500).json({ status: "fail", message: error.message });
  }
};

// PATCH /api/v1/rent/reports/:id/status
// Admin: Update report status
const updateReportStatus = async (req, res) => {
  try {
    const { status, adminNotes } = req.body;

    if (!["Pending", "Under Review", "Resolved", "Dismissed"].includes(status)) {
      return res.status(400).json({
        status: "fail",
        message: "Invalid status value",
      });
    }

    const report = await Report.findById(req.params.id);
    if (!report) {
      return res.status(404).json({
        status: "fail",
        message: "Report not found",
      });
    }

    report.status = status;
    if (adminNotes !== undefined) report.adminNotes = adminNotes;
    if (status === "Resolved" || status === "Dismissed") {
      report.resolvedBy = req.user._id;
      report.resolvedAt = new Date();
    }

    await report.save();

    // Notify the reporter of the update
    await createNotificationInternal({
      recipient: report.reporter._id || report.reporter,
      sender: req.user._id,
      title: "Report Status Updated",
      message: `Your report for property has been updated to "${status}".`,
      type: "report_status_updated",
      link: "/user/mybookings",
    });

    res.status(200).json({
      status: "success",
      message: `Report status updated to ${status}`,
      data: { report },
    });
  } catch (error) {
    res.status(500).json({ status: "fail", message: error.message });
  }
};

export { createReport, getAllReports, updateReportStatus };
