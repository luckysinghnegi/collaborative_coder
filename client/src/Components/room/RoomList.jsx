import { Link } from "react-router-dom";

export const RoomList = ({ room }) => {
  const collaboratorCount = room?.users?.length ?? 1;
  const initials = Array.from({ length: Math.min(collaboratorCount, 3) }, (_, index) => {
    const value = room?.users?.[index];
    if (!value) return "U";

    if (typeof value === "string") {
      return value.slice(0, 2).toUpperCase();
    }

    if (value?.username) {
      return value.username.slice(0, 2).toUpperCase();
    }

    if (value?.email) {
      return value.email.slice(0, 2).toUpperCase();
    }

    return "U";
  });

  const updatedLabel = room?.updatedAt
    ? new Date(room.updatedAt).toLocaleDateString()
    : "Just now";

  return (
    <Link
      to={`/editor/${room?.roomId}`}
      className="flex min-h-42 flex-col rounded-xl border border-[#1c2333] bg-[#0f1420] p-5 transition-all hover:-translate-y-0.5 hover:border-slate-600"
    >
      <div className="mb-4 flex items-start justify-between">
        <div className="flex h-9 w-9 items-center justify-center rounded-lg border border-[#1c2333] bg-[#0b0e16]">
          <svg viewBox="0 0 20 20" fill="none" className="h-4.5 w-4.5 text-slate-400">
            <path
              d="M7 5l-4 5 4 5M13 5l4 5-4 5"
              stroke="currentColor"
              strokeWidth="1.4"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
        </div>
        <span className="mt-2 h-2 w-2 rounded-full bg-cyan-300" />
      </div>

      <h3 className="mb-1 truncate font-mono text-[14.5px] font-medium text-slate-100">
        {room?.roomName || "Untitled room"}
      </h3>
      <p className="mb-4 text-xs text-slate-500">{room?.roomId}</p>

      <div className="mt-auto flex items-center justify-between">
        <div className="flex -space-x-2">
          {initials.map((initial, index) => (
            <span
              key={`${initial}-${index}`}
              className="flex h-6 w-6 items-center justify-center rounded-full border-2 border-[#0f1420] bg-[#1c2333] text-[9.5px] font-semibold font-mono text-cyan-200"
            >
              {initial}
            </span>
          ))}
        </div>
        <span className="text-[11.5px] text-slate-500">{updatedLabel}</span>
      </div>
    </Link>
  );
};
