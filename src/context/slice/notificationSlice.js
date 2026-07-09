import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";
import axios from "axios";
import { BaseUrl } from "../../services/BaseUrl";
import { toast } from "react-toastify";
import { options } from "../../utils/ToastOptions";

const initialState = {
  notifications: [],
  unreadCount: 0,
  loading: false,
  total: 0,
  page: 1,
  pages: 1,
};

export const fetchNotifications = createAsyncThunk(
  "notifications/fetch",
  async (payload = {}, { rejectWithValue, fulfillWithValue, getState }) => {
    const token = getState()?.auth?.user?.access_token;
    const page = payload.page || 1;
    try {
      const res = await axios.get(`${BaseUrl}api/notifications?page=${page}`, {
        headers: { Authorization: `Bearer ${token}` },
        withCredentials: true,
      });
      return fulfillWithValue(res.data);
    } catch (error) {
      return rejectWithValue(error.response?.data);
    }
  }
);

export const fetchUnreadCount = createAsyncThunk(
  "notifications/unreadCount",
  async (_, { rejectWithValue, fulfillWithValue, getState }) => {
    const token = getState()?.auth?.user?.access_token;
    try {
      const res = await axios.get(`${BaseUrl}api/notifications/unread-count`, {
        headers: { Authorization: `Bearer ${token}` },
        withCredentials: true,
      });
      return fulfillWithValue(res.data);
    } catch (error) {
      return rejectWithValue(error.response?.data);
    }
  }
);

export const markNotificationRead = createAsyncThunk(
  "notifications/markRead",
  async (payload, { rejectWithValue, fulfillWithValue, getState }) => {
    const token = getState()?.auth?.user?.access_token;
    const id = payload.notificationId || "all";
    try {
      const res = await axios.patch(
        `${BaseUrl}api/notifications/read/${id}`,
        {},
        { headers: { Authorization: `Bearer ${token}` }, withCredentials: true }
      );
      return fulfillWithValue({ ...res.data, notificationId: id });
    } catch (error) {
      return rejectWithValue(error.response?.data);
    }
  }
);

const notificationSlice = createSlice({
  name: "notifications",
  initialState,
  reducers: {
    addRealtimeNotification: (state, action) => {
      state.notifications.unshift(action.payload);
      state.unreadCount += 1;
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(fetchNotifications.pending, (state) => {
        state.loading = true;
      })
      .addCase(fetchNotifications.fulfilled, (state, action) => {
        state.loading = false;
        state.notifications = action.payload.notifications;
        state.total = action.payload.total;
        state.page = action.payload.page;
        state.pages = action.payload.pages;
      })
      .addCase(fetchNotifications.rejected, (state, action) => {
        state.loading = false;
      })
      .addCase(fetchUnreadCount.fulfilled, (state, action) => {
        state.unreadCount = action.payload.unreadCount;
      })
      .addCase(markNotificationRead.fulfilled, (state, action) => {
        if (action.payload.notificationId === "all") {
          state.notifications = state.notifications.map((n) => ({ ...n, read: true }));
          state.unreadCount = 0;
        } else {
          const idx = state.notifications.findIndex((n) => n._id === action.payload.notificationId);
          if (idx !== -1) {
            state.notifications[idx].read = true;
            state.unreadCount = Math.max(0, state.unreadCount - 1);
          }
        }
        toast.success(action.payload.message, options);
      });
  },
});

export const { addRealtimeNotification } = notificationSlice.actions;
export default notificationSlice.reducer;
