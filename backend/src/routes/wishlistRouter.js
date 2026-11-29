import express from "express";
import { protect } from "../controllers/authController.js";
import {
  getWishlist,
  addToWishlist,
  removeFromWishlist,
} from "../controllers/wishlistController.js";

const wishlistRouter = express.Router();

wishlistRouter.get("/", protect, getWishlist);
wishlistRouter.post("/:propertyId", protect, addToWishlist);
wishlistRouter.delete("/:propertyId", protect, removeFromWishlist);

export { wishlistRouter };
