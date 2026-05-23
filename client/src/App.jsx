import { useEffect, useState } from "react";
import { io } from "socket.io-client";

import JoinChat from "./components/JoinChat";
import Sidebar from "./components/Sidebar";
import ChatMessages from "./components/ChatMessages";
import MessageInput from "./components/MessageInput";

const socket = io("http://localhost:5000");

function App() {
  const [username, setUsername] = useState("");
  const [joined, setJoined] = useState(false);

  const [message, setMessage] = useState("");
  const [messages, setMessages] = useState([]);

  const [onlineUsers, setOnlineUsers] = useState([]);

  useEffect(() => {
    socket.on("receiveMessage", (data) => {
      setMessages((prev) => [...prev, data]);
    });

    socket.on("onlineUsers", (users) => {
      setOnlineUsers(users);
    });

    Notification.requestPermission();

    return () => {
      socket.off("receiveMessage");
      socket.off("onlineUsers");
    };
  }, []);

  const joinChat = () => {
    if (!username) return;

    socket.emit("join", username);

    setJoined(true);
  };

  const sendMessage = () => {
    if (!message) return;

    const data = {
      username,
      message,
    };

    socket.emit("sendMessage", data);

    setMessage("");
  };

  if (!joined) {
    return (
      <JoinChat
        username={username}
        setUsername={setUsername}
        joinChat={joinChat}
      />
    );
  }

  return (
    <div className="h-screen flex bg-gray-100">

      <Sidebar onlineUsers={onlineUsers} />

      <div className="flex-1 flex flex-col">

        <ChatMessages
          messages={messages}
          username={username}
        />

        <MessageInput
          message={message}
          setMessage={setMessage}
          sendMessage={sendMessage}
        />

      </div>
    </div>
  );
}

export default App;