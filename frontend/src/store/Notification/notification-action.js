import { axiosInstance } from "../../utils/axios";
import { notificationActions } from "./notification-slice";

export const fetchNotifications = () => async (dispatch) => {
  try {
    dispatch(notificationActions.setLoading(true));
    const response = await axiosInstance.get("/v1/rent/notifications");
    if (response.data?.status === "success") {
      dispatch(notificationActions.setNotifications(response.data.data));
    }
  } catch (error) {
    console.error("Fetch notifications error:", error.response?.data?.message || error.message);
    dispatch(notificationActions.setError(error.message));
  }
};

export const markAsReadAction = (id) => async (dispatch) => {
  try {
    dispatch(notificationActions.markNotificationAsRead(id));
    await axiosInstance.patch(`/v1/rent/notifications/${id}/read`);
  } catch (error) {
    console.error("Mark as read error:", error);
  }
};

export const markAllAsReadAction = () => async (dispatch) => {
  try {
    dispatch(notificationActions.markAllNotificationsAsRead());
    await axiosInstance.patch("/v1/rent/notifications/read-all");
  } catch (error) {
    console.error("Mark all as read error:", error);
  }
};
