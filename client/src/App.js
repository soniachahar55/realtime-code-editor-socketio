import React, { useEffect, useState } from "react";
import { io } from "socket.io-client";

const socket = io("http://localhost:3001");

function App() {
  const [code, setCode] = useState("");
  const [room, setRoom] = useState("");

  useEffect(() => {
    socket.on("code-update", (data) => {
      setCode(data);
    });
  }, []);

  const joinRoom = () => {
    if (room !== "") {
      socket.emit("join-room", room);
    }
  };

  const handleChange = (e) => {
    if (!room) {
      alert("Join a room first");
      return;
    }

    const newCode = e.target.value;
    setCode(newCode);
    socket.emit("code-change", { room, code: newCode });
  };

  return (
    <div style={{
      maxWidth: "800px",
      margin: "40px auto",
      padding: "20px",
      border: "1px solid #ddd",
      borderRadius: "10px"
    }}>
      <h2>Real-Time Collaborative Code Editor</h2>

      <input
        type="text"
        placeholder="Enter Room ID"
        value={room}
        onChange={(e) => setRoom(e.target.value)}
        style={{ padding: "8px", marginRight: "10px" }}
      />

      <button
        onClick={joinRoom}
        style={{ padding: "8px 12px" }}
      >
        Join Room
      </button>

      <textarea
        value={code}
        onChange={handleChange}
        rows="20"
        style={{
          width: "100%",
          marginTop: "15px",
          padding: "10px",
          fontFamily: "monospace"
        }}
        placeholder="Start coding with your team..."
      />
    </div>
  );
}

export default App;