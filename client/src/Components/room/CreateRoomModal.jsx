import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { v4 as uuidv4 } from "uuid";
import { createRoom } from "../../api/authApi";

export default function CreateRoomModal({ isOpen, onClose, onCreated }) {
  const navigate = useNavigate();
  const [roomName, setRoomName] = useState("Untitled room");
  const [roomId, setRoomId] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);

  useEffect(() => {
    if (isOpen) {
      setRoomName("Untitled room");
      setRoomId(uuidv4());
    }
  }, [isOpen]);

  if (!isOpen) {
    return null;
  }

  const refreshRoomId = () => {
    setRoomId(uuidv4());
  };

  const handleSubmit = async (event) => {
    event.preventDefault();

    if (!roomName.trim() || !roomId.trim()) {
      return;
    }

    try {
      setIsSubmitting(true);
      const response = await createRoom({
        roomName: roomName.trim(),
        roomId: roomId.trim(),
      });

      const createdRoomId = response?.data?.room?.roomId || roomId.trim();
      onCreated?.();
      onClose();
      navigate(`/editor/${createdRoomId}`);
    } catch (error) {
      console.error("Error creating room:", error);
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/80 px-4 py-8 backdrop-blur-sm">
      <div className="w-full max-w-md rounded-2xl border border-slate-700/70 bg-[#0f172a] p-6 shadow-2xl shadow-slate-950/50">
        <div className="mb-6 flex items-start justify-between gap-4">
          <div>
            <p className="text-sm font-medium uppercase tracking-[0.2em] text-cyan-300">
              New room
            </p>
            <h2 className="mt-2 text-xl font-semibold text-white">
              Create a collaborative workspace
            </h2>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="rounded-full border border-slate-700 p-2 text-slate-400 transition hover:border-slate-500 hover:text-white"
          >
            <svg viewBox="0 0 16 16" fill="none" className="h-4 w-4">
              <path
                d="M4 4l8 8M12 4l-8 8"
                stroke="currentColor"
                strokeWidth="1.6"
                strokeLinecap="round"
              />
            </svg>
          </button>
        </div>

        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="mb-2 block text-sm font-medium text-slate-300">
              Room name
            </label>
            <input
              type="text"
              value={roomName}
              onChange={(event) => setRoomName(event.target.value)}
              placeholder="Enter room name"
              className="w-full rounded-xl border border-slate-700 bg-slate-900/70 px-4 py-3 text-sm text-white outline-none transition focus:border-cyan-400"
            />
          </div>

          <div>
            <div className="mb-2 flex items-center justify-between">
              <label className="block text-sm font-medium text-slate-300">
                Room ID
              </label>
              <button
                type="button"
                onClick={refreshRoomId}
                className="text-sm text-cyan-300 transition hover:text-cyan-200"
              >
                Refresh ID
              </button>
            </div>
            <input
              type="text"
              value={roomId}
              onChange={(event) => setRoomId(event.target.value)}
              placeholder="Enter room ID"
              className="w-full rounded-xl border border-slate-700 bg-slate-900/70 px-4 py-3 text-sm text-white outline-none transition focus:border-cyan-400"
            />
          </div>

          <div className="flex items-center justify-end gap-3 pt-2">
            <button
              type="button"
              onClick={onClose}
              className="rounded-xl border border-slate-700 px-4 py-2.5 text-sm font-medium text-slate-300 transition hover:border-slate-500 hover:text-white"
            >
              Cancel
            </button>
            <button
              type="submit"
              disabled={isSubmitting}
              className="rounded-xl bg-cyan-300 px-4 py-2.5 text-sm font-semibold text-slate-900 transition hover:bg-cyan-200 disabled:cursor-not-allowed disabled:opacity-70"
            >
              {isSubmitting ? "Creating..." : "Create room"}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
