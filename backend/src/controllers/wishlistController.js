import { Wishlist } from "../Models/wishlistModel.js";

// GET  /api/v1/rent/wishlist
const getWishlist = async (req, res) => {
  try {
    const wishlist = await Wishlist.findOne({ user: req.user._id }).populate({
      path: "properties",
      select: "propertyName images price address propertyType maximumGuest rating reviewCount isActive",
    });

    res.status(200).json({
      status: "success",
      data: wishlist ? wishlist.properties : [],
    });
  } catch (error) {
    res.status(500).json({ status: "fail", message: error.message });
  }
};

// POST  /api/v1/rent/wishlist/:propertyId
const addToWishlist = async (req, res) => {
  try {
    const { propertyId } = req.params;

    let wishlist = await Wishlist.findOne({ user: req.user._id });

    if (!wishlist) {
      wishlist = await Wishlist.create({
        user: req.user._id,
        properties: [propertyId],
      });
    } else {
      if (wishlist.properties.includes(propertyId)) {
        return res.status(200).json({
          status: "success",
          message: "Property already in wishlist",
          data: wishlist.properties,
        });
      }
      wishlist.properties.push(propertyId);
      await wishlist.save();
    }

    res.status(200).json({
      status: "success",
      message: "Added to wishlist",
      data: wishlist.properties,
    });
  } catch (error) {
    res.status(500).json({ status: "fail", message: error.message });
  }
};

// DELETE  /api/v1/rent/wishlist/:propertyId
const removeFromWishlist = async (req, res) => {
  try {
    const { propertyId } = req.params;

    const wishlist = await Wishlist.findOne({ user: req.user._id });

    if (!wishlist) {
      return res.status(200).json({
        status: "success",
        message: "Wishlist is empty",
        data: [],
      });
    }

    wishlist.properties = wishlist.properties.filter(
      (id) => id.toString() !== propertyId
    );
    await wishlist.save();

    res.status(200).json({
      status: "success",
      message: "Removed from wishlist",
      data: wishlist.properties,
    });
  } catch (error) {
    res.status(500).json({ status: "fail", message: error.message });
  }
};

export { getWishlist, addToWishlist, removeFromWishlist };
