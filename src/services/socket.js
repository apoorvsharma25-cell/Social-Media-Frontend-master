import { io } from "socket.io-client";
import { BaseUrl } from "./BaseUrl";

let socket = null;

export const connectSocket = (userId) => {
  if (socket?.connected) return socket;

  const url = BaseUrl.endsWith("/") ? BaseUrl.slice(0, -1) : BaseUrl;
  socket = io(url, {
    transports: ["websocket", "polling"],
  });

  socket.on("connect", () => {
    console.log("Socket connected:", socket.id);
    socket.emit("user_online", userId);
  });

  socket.on("disconnect", () => {
    console.log("Socket disconnected");
  });

  return socket;
};

export const getSocket = () => socket;

export const disconnectSocket = () => {
  if (socket) {
    socket.disconnect();
    socket = null;
  }
};
