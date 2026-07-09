import React, { useEffect } from "react";
import { Navigate, Route, Routes } from "react-router-dom";
import Login from "../pages/auth/Login";
import PageNotFound from "../components/PageNotFound";
import Home from "../pages/Home";
import ProfileDetail from "../pages/profile/ProfileDetail";
import { useDispatch, useSelector } from "react-redux";
import Layout from "../layout/Layout";
import EditProfile from "../pages/profile/EditProfile";
import Discover from "../pages/Discover";
import PostDetail from "../pages/PostDetail";
import Notifications from "../pages/Notifications";
import { loggedInUserProfile } from "../context/slice/authSlice";
import { connectSocket, disconnectSocket } from "../services/socket";
import { addRealtimeNotification, fetchUnreadCount } from "../context/slice/notificationSlice";

const ProtectedRoute = ({ children }) => {
  const { user } = useSelector((store) => store.auth);
  if (!user?.access_token) return <Navigate to="/auth" replace />;
  return <Layout>{children}</Layout>;
};

const Router = () => {
  const { user } = useSelector((store) => store.auth);
  const dispatch = useDispatch();

  useEffect(() => {
    if (user?.user?._id) {
      dispatch(loggedInUserProfile());
      dispatch(fetchUnreadCount());

      // Connect socket
      const socket = connectSocket(user.user._id);

      // Listen for real-time notifications
      socket.on("receive_notification", (notification) => {
        dispatch(addRealtimeNotification(notification));
      });

      return () => {
        disconnectSocket();
      };
    }
  }, [user?.user?._id, dispatch]);

  return (
    <Routes>
      <Route path="/" element={<ProtectedRoute><Home /></ProtectedRoute>} />
      <Route path="/discover" element={<ProtectedRoute><Discover /></ProtectedRoute>} />
      <Route path="/discover/:id" element={<ProtectedRoute><PostDetail /></ProtectedRoute>} />
      <Route path="/notifications" element={<ProtectedRoute><Notifications /></ProtectedRoute>} />
      <Route path="/user-posts/:userId" element={<ProtectedRoute><ProfileDetail /></ProtectedRoute>} />
      <Route path="/profile/:id" element={<ProtectedRoute><ProfileDetail /></ProtectedRoute>} />
      <Route path="/edit-profile/:id" element={<ProtectedRoute><EditProfile /></ProtectedRoute>} />
      <Route
        path="/auth"
        element={!user?.access_token ? <Login /> : <Navigate to="/" replace />}
      />
      <Route path="*" element={<PageNotFound />} />
    </Routes>
  );
};

export default Router;
