import React, { useState, useEffect, useCallback, useRef } from "react";
import { useParams, useLocation, useNavigate } from "react-router-dom";
import Avatar from "react-avatar";
import { toast } from "react-hot-toast";
import CodeEditor from "../Components/editor/CodeEditor.jsx";
import socket from "../socket/socket.js";
import { useAuth } from "../hooks/useAuth";

// ---------- Sub-components ----------

const Sidebar = ({ roomId, name, clients, onCopy, onLeave }) => {
  const [copied, setCopied] = useState(false);
  const copyTimeoutRef = useRef(null);
  // console.log("Sidebar props:", { roomId, name, clients });
  const handleCopy = () => {
    onCopy();
    setCopied(true);
    clearTimeout(copyTimeoutRef.current);
    copyTimeoutRef.current = setTimeout(() => setCopied(false), 2000);
  };

  useEffect(() => {
    return () => clearTimeout(copyTimeoutRef.current);
  }, []);

  return (
    <aside className="w-72 bg-[#0b1120] border-r border-gray-800 flex flex-col h-full relative">
      {/* Logo */}
      <div className="p-5 border-b border-gray-800 bg-linear-to-r from-[#0b1120] to-[#111827]">
        <h1 className="text-2xl font-bold text-blue-400 flex items-center gap-2">
          <span className="bg-blue-500/20 p-1.5 rounded-lg">⌨️</span>
          CodeSphere
        </h1>
        <p className="text-xs text-gray-500 mt-1 tracking-wider">
          COLLABORATIVE EDITOR
        </p>
      </div>

      {/* User */}
      <div className="p-5 border-b border-gray-800">
        <p className="text-xs text-gray-500 uppercase tracking-wider">
          Connected as
        </p>
        <div className="flex items-center gap-3 mt-2">
          <Avatar
            name={name}
            size="32"
            round={true}
            className="ring-2 ring-blue-500/30"
          />
          <span className="font-semibold text-gray-200">{name}</span>
        </div>
      </div>

      {/* Room ID */}
      <div className="p-5 border-b border-gray-800">
        <p className="text-xs text-gray-500 uppercase tracking-wider">
          Room ID
        </p>
        <div className="mt-2 flex items-center gap-2 bg-[#1a2332] p-3 rounded-lg text-sm">
          <span className="font-mono text-gray-300 truncate flex-1">
            {roomId}
          </span>
          <button
            onClick={handleCopy}
            className="text-gray-400 hover:text-white transition p-1 rounded hover:bg-gray-700"
            title="Copy Room ID"
          >
            {copied ? (
              <span className="text-green-400 text-xs">✓</span>
            ) : (
              <span>📋</span>
            )}
          </button>
        </div>
      </div>

      {/* Online Users */}
      <div className="flex-1 p-5 overflow-y-auto">
        <div className="flex items-center gap-2 mb-4">
          <span className="text-gray-400">👥</span>
          <h3 className="font-semibold text-gray-300">Online Users</h3>
          <span className="ml-auto text-xs bg-gray-800 px-2 py-0.5 rounded-full text-gray-400">
            {clients.length}
          </span>
        </div>
        <div className="space-y-2.5">
          {clients.map((client) => (
            <div
              key={client.socketId}
              className="flex items-center gap-3 bg-[#1a2332] rounded-lg p-3 hover:bg-[#1f2a3a] transition"
            >
              <div className="relative">
                <Avatar name={client.name} size="32" round={true} />
                <span className="absolute -bottom-0.5 -right-0.5 w-3 h-3 bg-green-500 rounded-full border-2 border-[#1a2332] animate-pulse" />
              </div>
              <span className="text-sm text-gray-200 truncate">
                {client.name}
              </span>
            </div>
          ))}
        </div>
      </div>

      {/* Actions */}
      <div className="p-5 border-t border-gray-800 space-y-3 bg-[#0b1120]/80 backdrop-blur-sm">
        <button
          onClick={onLeave}
          className="w-full flex items-center justify-center gap-2 bg-red-600/80 hover:bg-red-600 text-white py-2.5 rounded-lg transition font-medium"
        >
          <span>🚪</span>
          Leave Room
        </button>
      </div>
    </aside>
  );
};

const TabBar = ({ activeTab, onTabChange }) => {
  const tabs = [
    { id: "html", label: "index.html" },
    { id: "css", label: "style.css" },
    { id: "js", label: "script.js" },
  ];

  return (
    <div className="flex bg-[#0d1729] border-b border-gray-800 px-2 pt-2 gap-1">
      {tabs.map((tab) => (
        <button
          key={tab.id}
          onClick={() => onTabChange(tab.id)}
          className={`px-5 py-2.5 text-sm font-medium rounded-t-lg transition-all ${
            activeTab === tab.id
              ? "bg-[#1e2a3a] text-white shadow-[inset_0_-2px_0_#3b82f6]"
              : "text-gray-400 hover:text-gray-200 hover:bg-[#1a2332]"
          }`}
        >
          {tab.label}
        </button>
      ))}
    </div>
  );
};

// ---------- Main Component ----------

function EditorPage() {
  const { roomId } = useParams();
  const navigate = useNavigate();
  const { user, loading } = useAuth();

  const storedUser = (() => {
    try {
      return JSON.parse(localStorage.getItem("braid_user") || "null");
    } catch {
      return null;
    }
  })();

  const name = user?.name || user?.userName || user?.email || storedUser?.name || storedUser?.userName || storedUser?.email || "";

  const [clients, setClients] = useState([]);
  const [activeTab, setActiveTab] = useState("html");
  const [isLeaving, setIsLeaving] = useState(false);

  // --- Socket event handlers ---
  useEffect(() => {
    if (loading) return;

    if (!roomId) {
      toast.error("Missing room ID");
      return;
    }

    if (!name) {
      toast.error("Please log in to enter a room");
      return;
    }

    socket.emit("join-room", { roomId, name });
    const handleUsers = (users) => setClients(users);
    socket.on("users", handleUsers);

    return () => {
      socket.off("users", handleUsers);
    };
  }, [roomId, name, loading]);

  // --- Copy room ID ---
  const handleCopyRoomId = useCallback(async () => {
    try {
      await navigator.clipboard.writeText(roomId);
      toast.success("Room ID copied!");
    } catch {
      toast.error("Failed to copy");
    }
  }, [roomId]);

  // --- Leave room ---
  const leaveRoom = useCallback(() => {
    if (isLeaving) return;
    setIsLeaving(true);

    socket.emit("leave-room", { roomId, name });
    socket.disconnect();
    toast.success("You left the room");
    navigate("/dashboard");
  }, [roomId, name, navigate, isLeaving]);

  // --- Run code placeholder ---
  const handleRunCode = () => {
    toast("🚀 Running code... (integrate your backend here)");
  };

  return (
    <div className="h-screen w-screen bg-[#0b1120] text-gray-200 flex overflow-hidden">
      {/* Sidebar */}
      <Sidebar
        roomId={roomId}
        name={name}
        clients={clients}
        onCopy={handleCopyRoomId}
        onLeave={leaveRoom}
      />

      {/* Main Editor Area */}
      <main className="flex-1 flex flex-col min-w-0">
        {/* Top Bar */}
        <div className="h-14 bg-[#0d1729] border-b border-gray-800 flex items-center justify-between px-6">
          <div className="flex items-center gap-3">
            <span className="text-sm text-gray-400">📁</span>
            <span className="text-sm font-mono text-gray-300">
              {activeTab === "html"
                ? "index.html"
                : activeTab === "css"
                  ? "style.css"
                  : "script.js"}
            </span>
            <span className="text-xs bg-gray-800 px-2 py-0.5 rounded-full text-gray-400">
              {activeTab.toUpperCase()}
            </span>
          </div>
          <button
            onClick={handleRunCode}
            className="flex items-center gap-2 bg-green-600/80 hover:bg-green-600 text-white px-4 py-1.5 rounded-lg transition font-medium text-sm"
          >
            <span>▶</span>
            Run
          </button>
        </div>

        {/* Tab Bar */}
        <TabBar activeTab={activeTab} onTabChange={setActiveTab} />

        {/* Editor */}
        <div className="flex-1 bg-[#0d1117] overflow-auto">
          <CodeEditor currentTab={activeTab} roomId={roomId} />
        </div>
      </main>
    </div>
  );
}

export default EditorPage;
