import { useState } from "react";
import axios from "axios";
import {
  ChatWrapper,
  ChatHeader,
  ChatSuggestions,
  ChatBox,
  InputContainer,
  Input,
  SendButton,
  UserMsg,
  BotMsg,
  CitationButton,
} from "./ChatPanel.style";
import { FiSend } from "react-icons/fi";

const ChatPanel = ({ onCitationClick, fileName }) => {
  const [message, setMessage] = useState("");
  const [chat, setChat] = useState([]);

  const handleSend = async (e) => {
    e.preventDefault();
    if (!message.trim()) return;

    const userMsg = { type: "user", text: message };
    setChat((prev) => [...prev, userMsg]);
    setMessage("");

    try {
      const res = await axios.post("http://localhost:8080/ask", {
        question: message,
        fileName,
      });

      const botMsg = {
        type: "bot",
        text: res.data.answer,
        citations: res.data.citations,
      };
      setChat((prev) => [...prev, botMsg]);
    } catch (err) {
      console.error(err);
      setChat((prev) => [
        ...prev,
        { type: "bot", text: "❌ Error getting response" },
      ]);
    }
  };

  return (
    <ChatWrapper>
      <ChatHeader>
        📄 Your document is ready!
        <ChatSuggestions>
          <li>• "What is the main topic of this document?"</li>
          <li>• "Can you summarize the key points?"</li>
          <li>• "What are the conclusions or recommendations?"</li>
        </ChatSuggestions>
      </ChatHeader>

      <ChatBox>
        {chat.map((msg, idx) =>
          msg.type === "user" ? (
            <UserMsg key={idx}>{msg.text}</UserMsg>
          ) : (
            <BotMsg key={idx}>
              {msg.text}
              {msg.citations &&
                msg.citations.map((c, i) => (
                  <CitationButton key={i} onClick={() => onCitationClick(c.page)}>
                    [Page {c.page}]
                  </CitationButton>
                ))}
            </BotMsg>
          )
        )}
      </ChatBox>

      <InputContainer onSubmit={handleSend}>
        <Input
          type="text"
          placeholder="Ask about the document..."
          value={message}
          onChange={(e) => setMessage(e.target.value)}
        />
        <SendButton type="submit">
          <FiSend />
        </SendButton>
      </InputContainer>
    </ChatWrapper>
  );
};

export default ChatPanel;
