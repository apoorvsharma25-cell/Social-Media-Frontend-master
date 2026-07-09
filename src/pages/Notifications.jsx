import React, { useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import {
  fetchNotifications,
  markNotificationRead,
  fetchUnreadCount,
} from "../context/slice/notificationSlice";
import {
  Avatar,
  Badge,
  Button,
  CircularProgress,
  Divider,
  List,
  ListItem,
  ListItemAvatar,
  ListItemText,
  Typography,
  Chip,
  Box,
} from "@mui/material";
import { useNavigate } from "react-router-dom";
import FavoriteIcon from "@mui/icons-material/Favorite";
import ChatBubbleOutlineIcon from "@mui/icons-material/ChatBubbleOutline";
import PersonAddIcon from "@mui/icons-material/PersonAdd";
import DoneAllIcon from "@mui/icons-material/DoneAll";
import timeAgo from "../utils/DateConverter";

const notificationIcons = {
  like: <FavoriteIcon sx={{ color: "#e53935", fontSize: 20 }} />,
  comment: <ChatBubbleOutlineIcon sx={{ color: "#1e88e5", fontSize: 20 }} />,
  follow: <PersonAddIcon sx={{ color: "#43a047", fontSize: 20 }} />,
};

const notificationMessages = {
  like: "liked your post",
  comment: "commented on your post",
  follow: "started following you",
};

const Notifications = () => {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const { notifications, loading, unreadCount } = useSelector(
    (store) => store.notifications
  );

  useEffect(() => {
    dispatch(fetchNotifications());
    dispatch(fetchUnreadCount());
  }, [dispatch]);

  const handleMarkAllRead = () => {
    dispatch(markNotificationRead({ notificationId: "all" }));
  };

  const handleNotificationClick = (notification) => {
    if (!notification.read) {
      dispatch(markNotificationRead({ notificationId: notification._id }));
    }
    if (notification.type === "follow") {
      navigate(`/profile/${notification.sender?._id}`);
    } else if (notification.post) {
      navigate(`/discover/${notification.post?._id}`);
    }
  };

  return (
    <section className="main" style={{ padding: "1rem" }}>
      <Box
        sx={{
          maxWidth: 700,
          mx: "auto",
          bgcolor: "background.paper",
          borderRadius: 3,
          overflow: "hidden",
          boxShadow: "0 4px 24px rgba(0,0,0,0.08)",
        }}
      >
        <Box
          sx={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            p: 2.5,
            borderBottom: "1px solid",
            borderColor: "divider",
          }}
        >
          <Box sx={{ display: "flex", alignItems: "center", gap: 1.5 }}>
            <Typography variant="h5" fontWeight={700}>
              Notifications
            </Typography>
            {unreadCount > 0 && (
              <Chip
                label={`${unreadCount} new`}
                color="primary"
                size="small"
                sx={{ fontWeight: 600 }}
              />
            )}
          </Box>
          {unreadCount > 0 && (
            <Button
              startIcon={<DoneAllIcon />}
              onClick={handleMarkAllRead}
              size="small"
              variant="outlined"
              sx={{ textTransform: "none", borderRadius: 2 }}
            >
              Mark all read
            </Button>
          )}
        </Box>

        {loading && (
          <Box sx={{ display: "flex", justifyContent: "center", py: 6 }}>
            <CircularProgress />
          </Box>
        )}

        {!loading && notifications.length === 0 && (
          <Box sx={{ textAlign: "center", py: 8, px: 2 }}>
            <Typography variant="h1" sx={{ fontSize: "4rem", mb: 1 }}>
              🔔
            </Typography>
            <Typography variant="h6" color="text.secondary">
              No notifications yet
            </Typography>
            <Typography variant="body2" color="text.secondary" sx={{ mt: 0.5 }}>
              When someone likes, comments, or follows you, you'll see it here.
            </Typography>
          </Box>
        )}

        {!loading && notifications.length > 0 && (
          <List sx={{ p: 0 }}>
            {notifications.map((notification, index) => (
              <React.Fragment key={notification._id}>
                <ListItem
                  onClick={() => handleNotificationClick(notification)}
                  sx={{
                    cursor: "pointer",
                    bgcolor: notification.read
                      ? "transparent"
                      : "rgba(80, 72, 229, 0.04)",
                    transition: "all 0.2s ease",
                    "&:hover": {
                      bgcolor: notification.read
                        ? "action.hover"
                        : "rgba(80, 72, 229, 0.08)",
                    },
                    py: 1.5,
                    px: 2.5,
                    borderLeft: notification.read
                      ? "3px solid transparent"
                      : "3px solid #5048E5",
                  }}
                >
                  <ListItemAvatar>
                    <Badge
                      overlap="circular"
                      anchorOrigin={{ vertical: "bottom", horizontal: "right" }}
                      badgeContent={notificationIcons[notification.type]}
                    >
                      <Avatar
                        src={notification.sender?.avatar}
                        alt={notification.sender?.username}
                        sx={{ width: 48, height: 48 }}
                      />
                    </Badge>
                  </ListItemAvatar>
                  <ListItemText
                    primary={
                      <Typography variant="body1" component="span">
                        <strong>
                          {notification.sender?.fullname ||
                            notification.sender?.username}
                        </strong>{" "}
                        {notificationMessages[notification.type]}
                      </Typography>
                    }
                    secondary={timeAgo(notification.createdAt)}
                    sx={{ ml: 1 }}
                  />
                  {notification.post?.images?.[0] && (
                    <img
                      src={notification.post.images[0]}
                      alt="post"
                      style={{
                        width: 48,
                        height: 48,
                        borderRadius: 8,
                        objectFit: "cover",
                        marginLeft: 8,
                      }}
                    />
                  )}
                </ListItem>
                {index < notifications.length - 1 && (
                  <Divider variant="inset" component="li" />
                )}
              </React.Fragment>
            ))}
          </List>
        )}
      </Box>
    </section>
  );
};

export default Notifications;
