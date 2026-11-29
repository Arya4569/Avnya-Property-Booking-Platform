import { createSlice } from "@reduxjs/toolkit";

const wishlistSlice = createSlice({
  name: "wishlist",
  initialState: {
    items: [], // Array of property IDs
    properties: [], // Full property objects (for wishlist page)
    loading: false,
    error: null,
  },
  reducers: {
    setWishlistRequest(state) {
      state.loading = true;
    },
    setWishlistItems(state, action) {
      state.items = action.payload.map((p) =>
        typeof p === "string" ? p : p._id
      );
      state.properties = action.payload.filter((p) => typeof p === "object");
      state.loading = false;
    },
    addItem(state, action) {
      if (!state.items.includes(action.payload)) {
        state.items.push(action.payload);
      }
    },
    removeItem(state, action) {
      state.items = state.items.filter((id) => id !== action.payload);
      state.properties = state.properties.filter(
        (p) => p._id !== action.payload
      );
    },
    setError(state, action) {
      state.error = action.payload;
      state.loading = false;
    },
    clearWishlist(state) {
      state.items = [];
      state.properties = [];
    },
  },
});

export const wishlistActions = wishlistSlice.actions;
export default wishlistSlice;
