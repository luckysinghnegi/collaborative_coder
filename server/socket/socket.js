import { Server } from "socket.io";

const users = new Map();
const roomFiles = new Map();

const getUsersInRoom = (roomId) => {
  return [...users.values()].filter((user) => user.roomId === roomId);
};

export const initializeSocket = (httpServer) => {
  const io = new Server(httpServer, {
    cors: {
      origin: "http://localhost:5173",
      methods: ["GET", "POST"],
    },
  });

  io.on("connection", (socket) => {
    socket.on("join-room", ({ roomId, name }) => {
      socket.join(roomId);

      users.set(socket.id, {
        socketId: socket.id,
        roomId,
        name,
      });
      socket.emit("users", getUsersInRoom(roomId));
      if (!roomFiles.has(roomId)) {
        roomFiles.set(roomId, {
          html: "",
          css: "",
          js: "",
        });
      }

      socket.emit("sync-code", roomFiles.get(roomId));
      io.to(roomId).emit("users", getUsersInRoom(roomId));
    });

    socket.on("code-change", ({ roomId, file, code }) => {
      console.log("code-change event hit", code);
      if (!roomFiles.has(roomId)) {
        roomFiles.set(roomId, { html: "", css: "", js: "" });
      }
      roomFiles.get(roomId)[file] = code ?? "";
      socket.to(roomId).emit("code-update", { file, code });
    });

    socket.on("disconnect", () => {
      const user = users.get(socket.id);
      if (user) {
        users.delete(socket.id);
        io.to(user.roomId).emit("users", getUsersInRoom(user.roomId));
      }
    });
  });

  return io;
};
