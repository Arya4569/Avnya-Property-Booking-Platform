import { wishlistActions } from "./wishlist-slice";
import { axiosInstance } from "../../utils/axios";

export const fetchWishlist = () => async (dispatch) => {
  try {
    dispatch(wishlistActions.setWishlistRequest());
    const { data } = await axiosInstance.get("/v1/rent/wishlist");
    dispatch(wishlistActions.setWishlistItems(data.data || []));
  } catch (error) {
    dispatch(
      wishlistActions.setError(
        error.response?.data?.message || error.message
      )
    );
  }
};

export const toggleWishlistItem = (propertyId) => async (dispatch, getState) => {
  try {
    const { items } = getState().wishlist;
    const isInWishlist = items.includes(propertyId);

    if (isInWishlist) {
      dispatch(wishlistActions.removeItem(propertyId));
      await axiosInstance.delete(`/v1/rent/wishlist/${propertyId}`);
    } else {
      dispatch(wishlistActions.addItem(propertyId));
      await axiosInstance.post(`/v1/rent/wishlist/${propertyId}`);
    }
  } catch (error) {
    // Revert on failure by re-fetching
    dispatch(fetchWishlist());
  }
};
