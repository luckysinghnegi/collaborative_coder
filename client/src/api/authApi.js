import axios from "axios";

const API = axios.create({
  baseURL: "http://localhost:5000/api",
});

export const registerUser = (userData) => {
  return API.post("/user/register", userData);
};

export const loginUser = (userData) => {
  return API.post("/user/login", userData);
};

export const createRoom = (roomData = {}) => {
  const token = localStorage.getItem("braid_token");
  return API.post("/room/create", roomData, {
    headers: {
      Authorization: `Bearer ${token}`,
    },
  });
};

export const roomList = () => {
  const token = localStorage.getItem("braid_token");
  return API.get("/room/roomList", {
    headers: {
      Authorization: `Bearer ${token}`,
    },
  });
};

export const joinRoom = (roomData) => {
  const token = localStorage.getItem("braid_token");
  return API.post(
    "/room/joinRoom",
    { roomId: roomData.roomId },
    {
      headers: {
        Authorization: `Bearer ${token}`,
      },
    },
  );
};

export const currentUser = () => {
  const token = localStorage.getItem("braid_token");
  return API.get("/user/current", {
    headers: {
      Authorization: `Bearer ${token}`,
    },
  });
};
