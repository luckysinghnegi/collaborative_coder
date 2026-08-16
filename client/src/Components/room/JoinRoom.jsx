import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { joinRoom } from "../../api/authApi";

function JoinRoom({ isOpen, onClose }) {
  const navigate = useNavigate();
  const [roomId, setRoomId] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [errorMessage, setErrorMessage] = useState("");

  if (!isOpen) {
    return null;
  }

  const handleJoinRoom = async (event) => {
    event.preventDefault();

    setErrorMessage("");

    if (!roomId.trim()) {
      setErrorMessage("Please enter a room ID.");
      return;
    }

    try {
      setIsSubmitting(true);
      const response = await joinRoom({ roomId: roomId.trim() });

      if (response?.status === 200 || response?.status === 201) {
        onClose?.();
        navigate(`/editor/${roomId}`);
      }
    } catch (error) {
      const status = error?.response?.status;
      const message =
        error?.response?.data?.message ||
        error?.message ||
        "Unable to join room.";

      console.error("Error joining room:", { status, message, error });
      setErrorMessage(`Failed to join room${status ? ` (${status})` : ""}: ${message}`);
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
              Join room
            </p>
            <h2 className="mt-2 text-xl font-semibold text-white">
              Enter an existing room
            </h2>
            <p className="mt-2 text-sm text-slate-400">
              Paste the room ID to join another workspace.
            </p>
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

        <form onSubmit={handleJoinRoom} className="space-y-4">
          <div>
            <label className="mb-2 block text-sm font-medium text-slate-300">
              Room ID
            </label>
            <input
              type="text"
              value={roomId}
              onChange={(event) => setRoomId(event.target.value)}
              placeholder="Enter room ID"
              className="w-full rounded-xl border border-slate-700 bg-slate-900/70 px-4 py-3 text-sm text-white outline-none transition focus:border-cyan-400"
            />
          </div>

          {errorMessage ? (
            <div className="rounded-xl border border-rose-500/40 bg-rose-500/10 px-3 py-2 text-sm text-rose-300">
              {errorMessage}
            </div>
          ) : null}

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
              {isSubmitting ? "Joining..." : "Join room"}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}

export default JoinRoom;
