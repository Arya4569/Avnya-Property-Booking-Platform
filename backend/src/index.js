import express from "express";
import dotenv from "dotenv";
import cors from "cors";
import cookieParser from "cookie-parser";
import helmet from "helmet";
import { router } from "./routes/userRoutes.js";
import { propertyRouter } from "./routes/propertyRouter.js";
import { bookingRouter } from "./routes/bookingRouter.js";
import { tripRouter } from "./routes/tripRouter.js";
import { wishlistRouter } from "./routes/wishlistRouter.js";
import { couponRouter } from "./routes/couponRouter.js";
import { notificationRouter } from "./routes/notificationRouter.js";
import { chatRouter } from "./routes/chatRouter.js";
import { reportRouter } from "./routes/reportRouter.js";
import { adminRouter } from "./routes/adminRouter.js";

import connectDB from "./utils/db.js";

dotenv.config();

const app = express();
app.set("trust proxy", 1);

// Security headers
app.use(helmet({ crossOriginResourcePolicy: { policy: "cross-origin" } }));

const allowedOrigins = [
  process.env.ORIGIN_ACCESS_URL,
  process.env.CLIENT_URL,
  "http://localhost:5173",
  "http://localhost:3000",
].filter(Boolean);

app.use(
  cors({
    origin: function (origin, callback) {
      if (!origin || allowedOrigins.includes(origin)) {
        callback(null, true);
      } else {
        callback(null, true); // permissive fallback in development
      }
    },
    credentials: true,
  })
);

//express.json
app.use(express.json({ limit: "50mb" }));

//urlencoded
app.use(express.urlencoded({ limit: "50mb", extended: true }));

//cookieParser
app.use(cookieParser());

const port = process.env.PORT || 8080;

//test route
app.get("/", (req, res) => {
  res.send("AVANYA server is running");
});

app.use("/api/v1/rent/user", router);
app.use("/api/v1/rent/listing", propertyRouter);
app.use("/api/v1/rent/user/booking", bookingRouter);
app.use("/api/v1/rent/trip", tripRouter);
app.use("/api/v1/rent/wishlist", wishlistRouter);
app.use("/api/v1/rent/coupons", couponRouter);
app.use("/api/v1/rent/notifications", notificationRouter);
app.use("/api/v1/rent/chat", chatRouter);
app.use("/api/v1/rent/reports", reportRouter);
app.use("/api/v1/rent/admin", adminRouter);

// Global error handler
app.use((err, req, res, next) => {
  console.error("Unhandled error:", err);
  res.status(err.statusCode || 500).json({
    status: "fail",
    message:
      process.env.NODE_ENV === "production"
        ? "Something went wrong"
        : err.message,
  });
});

const startServer = async () => {
  await connectDB();
  app.listen(port, () => {
    console.log(`App is running on port no: ${port}`);
  });
};

startServer();