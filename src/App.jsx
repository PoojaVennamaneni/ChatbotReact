import { useState } from "react";
import { ChatInput } from "./components/ChatInput";
import ChatMessages from "./components/ChatMessages";
import "./App.css";

function App() {
  const array = useState([
    {
      message: "hello chatbot",
      sender: "user",
      id: "id1",
    },
    {
      message: "Hello, how can I help you??",
      sender: "robot",
      id: "id2",
    },
    {
      message: "Can you get me Todays date??",
      sender: "user",
      id: "id3",
    },
    {
      message: "Todays date is 23 Nov",
      sender: "robot",
      id: "id4",
    },
  ]);
  const [chatMessages, setChatMessages] = array;
  return (
    <div className="app-container">
      <ChatMessages chatMessages={chatMessages} />
      <ChatInput
        chatMessages={chatMessages}
        setChatMessages={setChatMessages}
      />
    </div>
  );
}

export default App;
