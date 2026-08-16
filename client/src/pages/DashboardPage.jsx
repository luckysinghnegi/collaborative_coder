import { useEffect, useState } from "react";
import { roomList } from "../api/authApi";
import { RoomList } from "../Components/room/RoomList";
import CreateRoomModal from "../Components/room/CreateRoomModal";
import JoinRoom from "../Components/room/JoinRoom";

export default function DashboardPage() {
  const [rooms, setRooms] = useState([]);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [isJoinModalOpen, setIsJoinModalOpen] = useState(false);
  const [isLoading, setIsLoading] = useState(true);

  const fetchRooms = async () => {
    try {
      const response = await roomList();
      setRooms(response?.data?.rooms || []);
    } catch (error) {
      console.error("Error fetching rooms:", error);
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    fetchRooms();
  }, []);

  return (
    <div className="mx-auto max-w-6xl">
      <div className="mb-8 flex items-center justify-between">
        <div>
          <h1 className="mb-1 font-mono text-[22px] font-semibold tracking-tight">
            Your rooms
          </h1>
          <p className="text-[13.5px] text-slate-400">
            Pick up a session or start something new.
          </p>
        </div>
        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={() => setIsJoinModalOpen(true)}
            className="hidden items-center rounded-lg border border-slate-700 px-4 py-2.5 text-[13.5px] font-semibold text-slate-200 transition hover:border-slate-500 hover:text-white sm:flex"
          >
            Join room
          </button>
          <button
            type="button"
            onClick={() => setIsModalOpen(true)}
            className="hidden items-center gap-1.5 rounded-lg bg-cyan-300 px-4 py-2.5 text-[13.5px] font-semibold text-slate-900 transition-transform hover:-translate-y-0.5 hover:shadow-[0_10px_20px_-8px_rgba(125,211,252,0.45)] sm:flex"
          >
            <svg viewBox="0 0 16 16" fill="none" className="h-4 w-4">
              <path
                d="M8 3v10M3 8h10"
                stroke="currentColor"
                strokeWidth="1.8"
                strokeLinecap="round"
              />
            </svg>
            New Room
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
        <button
          type="button"
          onClick={() => setIsModalOpen(true)}
          className="group flex min-h-42 flex-col items-center justify-center rounded-xl border border-dashed border-[#2a3348] p-5 text-center transition-colors hover:border-cyan-300/50 hover:bg-cyan-300/5"
        >
          <div className="mb-3 flex h-10 w-10 items-center justify-center rounded-full border border-[#2a3348] bg-[#1c2333] transition-colors group-hover:border-cyan-300/50">
            <svg
              viewBox="0 0 16 16"
              fill="none"
              className="h-4 w-4 text-slate-400 transition-colors group-hover:text-cyan-300"
            >
              <path
                d="M8 3v10M3 8h10"
                stroke="currentColor"
                strokeWidth="1.8"
                strokeLinecap="round"
              />
            </svg>
          </div>
          <p className="text-[13.5px] font-medium text-slate-300 transition-colors group-hover:text-slate-100">
            Create a new room
          </p>
        </button>

        {isLoading ? (
          <p className="text-sm text-slate-400">Loading rooms...</p>
        ) : rooms.length === 0 ? (
          <p className="text-sm text-slate-400">No rooms yet. Create one to get started.</p>
        ) : (
          rooms.map((room) => <RoomList key={room._id || room.roomId} room={room} />)
        )}
      </div>

      <CreateRoomModal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        onCreated={fetchRooms}
      />
      <JoinRoom
        isOpen={isJoinModalOpen}
        onClose={() => setIsJoinModalOpen(false)}
      />
    </div>
  );
}


