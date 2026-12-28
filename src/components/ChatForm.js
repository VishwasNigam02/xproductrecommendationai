import { useState } from "react";

function ChatForm({ hasMessages, onAsk, onSave }) {
  const [text, setText] = useState("");

  const handleAsk = (event) => {
    event.preventDefault();
    if (!text.trim()) return;
    onAsk(text.trim());
    setText("");
  };

  return (
    <form className="chat-form" onSubmit={handleAsk}>
      <input
        type="text"
        aria-label="Your query"
        placeholder={
          hasMessages ? "Anything Else?" : "Please tell me about your query!"
        }
        autoComplete="off"
        value={text}
        onChange={(event) => setText(event.target.value)}
      />
      <button type="submit" className="button">
        Ask
      </button>
      {/* Crio's tests expect Save to be the last button of type "button" */}
      <button
        type="button"
        className="button outlined"
        disabled={!hasMessages}
        onClick={onSave}
      >
        Save
      </button>
    </form>
  );
}

export default ChatForm;
