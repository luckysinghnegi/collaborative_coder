import express from "express";
import { Room } from "../models/room.model.js";
import { createRoom, joinRoom, roomId } from "../controllers/room.controller.js";
import { validateToken } from "../middlewares/validationToken.js";

const route = express.Router();

route.get("/roomList", validateToken, async (req, res) => {
  try {
    const allRooms = await Room.find({
        users: { $in: [req.user.id] },
    })
    res.status(200).json({
      message: "Successfully fetched all rooms!",
      rooms: allRooms,
      user: req.user,
    });
  } catch (error) {
    res.status(500).json({
      message: error.message,
    });
  }
});

route.post("/create", validateToken, createRoom);
route.post("/joinRoom", validateToken, joinRoom);
route.get("/:roomId", validateToken, roomId);

route.delete("/:roomId", async (req, res) => {
  try {
    const { roomId } = req.params;
    const deletedRoom = await Room.findOneAndDelete({ roomId });
    if (!deletedRoom) {
      return res.status(404).json({ message: "Room not found" });
    }
    res.status(200).json({
      message: "Room deleted successfully!",
      room: deletedRoom,
    });
  } catch (error) {
    res.status(500).json({
      message: error.message,
    });
  }
});


export default route;