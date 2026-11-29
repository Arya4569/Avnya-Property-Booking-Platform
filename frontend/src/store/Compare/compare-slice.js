import { createSlice } from "@reduxjs/toolkit";
import toast from "react-hot-toast";

const initialItems = (() => {
  try {
    const saved = localStorage.getItem("avanya_compare") || localStorage.getItem("homelyhub_compare");
    return saved ? JSON.parse(saved) : [];
  } catch (e) {
    return [];
  }
})();

const compareSlice = createSlice({
  name: "compare",
  initialState: {
    items: initialItems,
    isOpen: false,
  },
  reducers: {
    toggleCompare(state, action) {
      const property = action.payload;
      const index = state.items.findIndex((p) => p._id === property._id);

      if (index >= 0) {
        state.items.splice(index, 1);
        toast.success("Removed from comparison");
      } else {
        if (state.items.length >= 4) {
          toast.error("You can compare maximum 4 properties at once");
          return;
        }
        state.items.push(property);
        toast.success(`Added "${property.propertyName?.slice(0, 20)}..." to compare`);
      }
      localStorage.setItem("avanya_compare", JSON.stringify(state.items));
    },
    removeFromCompare(state, action) {
      state.items = state.items.filter((p) => p._id !== action.payload);
      localStorage.setItem("avanya_compare", JSON.stringify(state.items));
      toast.success("Removed from comparison");
    },
    clearCompare(state) {
      state.items = [];
      localStorage.removeItem("avanya_compare");
      localStorage.removeItem("homelyhub_compare");
      toast.success("Comparison list cleared");
    },
    setCompareOpen(state, action) {
      state.isOpen = action.payload;
    },
  },
});

export const compareActions = compareSlice.actions;
export default compareSlice;
