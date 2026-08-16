import { Room } from "../models/room.model.js";

export const createRoom = async (req, res) => {
  try {
    const { roomName, roomId } = req.body;

    if (!req.user?.id) {
      return res.status(401).json({ message: "Unauthorized" });
    }

    if (!roomId) {
      return res.status(400).json({ message: "Room ID is required" });
    }

    const newRoom = new Room({
      roomName: roomName || "Untitled room",
      roomId,
      ownerId: req.user.id,
      users: [req.user.id],
    });

    await newRoom.save();

    res.status(201).json({
      message: "Room created successfully!",
      room: newRoom,
    });
  } catch (error) {
    res.status(500).json({
      message: error.message,
    });
  }
};

export const joinRoom = async (req, res) => {
  try {
    const { roomId } = req.body;
    const userId = req.user?.id;
    const room = await Room.findOne({ roomId });
    if (!room) {
      return res.status(404).json({ message: "Room not found" });
    }

    if (room.users.includes(userId)) {
      return res.status(400).json({ message: "User already in the room" });
    }

    room.users.push(userId);
    await room.save();
    res.status(200).json({
      message: "User joined the room successfully!",
      room,
    });
  } catch (error) {
    res.status(500).json({
      message: error.message,
    });
  }
};

export const roomId = async (req, res) => {
  try {
    const { roomId } = req.params;
    const room = await Room.findOne({ roomId }).populate(
      "users",
      "username email",
    );
    if (!room) {
      return res.status(404).json({ message: "Room not found" });
    }
    res.status(200).json({
      message: "Room found successfully!",
      room,
    });
  } catch (error) {
    res.status(500).json({
      message: error.message,
    });
  }
};
