import styled from "styled-components";

export const ChatWrapper = styled.div`
  flex: 1;
  padding: 1rem;
  background-color: #f9faff;
  border-right: 1px solid #e0e0e0;
  display: flex;
  flex-direction: column;
  height: 100vh;
`;

export const ChatHeader = styled.div`
  background-color: #f3e8ff;
  padding: 1rem;
  border-radius: 12px;
  margin-bottom: 1rem;
  font-weight: 500;
  position: relative;
  color: #4b0082;
`;

export const ChatSuggestions = styled.ul`
  margin-top: 0.5rem;
  padding-left: 1rem;
  font-size: 0.9rem;
  color: #6a5acd;

  li {
    margin-bottom: 0.4rem;
  }
`;

export const ChatBox = styled.div`
  flex: 1;
  overflow-y: auto;
`;

export const InputContainer = styled.form`
  display: flex;
  align-items: center;
  margin-top: auto;
  gap: 0.5rem;
`;

export const Input = styled.input`
  flex: 1;
  padding: 0.8rem 1rem;
  border-radius: 25px;
  border: 1px solid #ccc;
  background-color: white;
`;

export const SendButton = styled.button`
  background-color: #9145f3;
  border: none;
  border-radius: 50%;
  width: 44px;
  height: 44px;
  color: white;
  font-size: 1.2rem;
  cursor: pointer;
  display: grid;
  place-items: center;
`;

export const MessageWrapper = styled.div`
  margin: 10px 0;
`;

export const MessageBubble = styled.div`
  background-color: ${({ type }) => (type === "user" ? "#daf1fc" : "#f0f0f0")};
  padding: 10px;
  border-radius: 10px;
  max-width: 80%;
  margin-bottom: 5px;
`;

export const CitationContainer = styled.div`
  font-size: 12px;
  margin-top: 4px;
  color: #666;

  span {
    margin-right: 5px;
    cursor: pointer;
    color: #0077cc;

    &:hover {
      text-decoration: underline;
    }
  }
`;

export const BotMsg = styled.div`
  background-color: #f0f0f0;
  color: #333;
  padding: 10px 12px;
  margin: 8px 0;
  border-radius: 8px;
  align-self: flex-start;
  max-width: 90%;
  font-size: 15px;
  white-space: pre-wrap;
`;

export const UserMsg = styled.div`
  background-color: #007bff;
  color: white;
  padding: 10px 12px;
  margin: 8px 0;
  border-radius: 8px;
  align-self: flex-end;
  max-width: 90%;
  font-size: 15px;
  white-space: pre-wrap;
`;

export const CitationButton = styled.button`
  background: none;
  border: none;
  color: #007bff;
  margin-left: 5px;
  cursor: pointer;
  font-weight: bold;

  &:hover {
    text-decoration: underline;
  }
`;
