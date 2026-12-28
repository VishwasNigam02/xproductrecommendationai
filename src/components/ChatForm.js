import { useState } from "react";

// Ask and Save are separate forms, because both need a button of type "submit"
function ChatForm({ hasMessages, onAsk, onSave }) {
  const [text, setText] = useState("");

  const handleAsk = (event) => {
    event.preventDefault();
    if (!text.trim()) return;
    onAsk(text.trim());
    setText("");
  };

  const handleSave = (event) => {
    event.preventDefault();
    onSave();
  };

  return (
    <div className="chat-form">
      <form onSubmit={handleAsk}>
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
      </form>
      <form onSubmit={handleSave}>
        <button
          type="submit"
          className="button outlined"
          disabled={!hasMessages}
        >
          Save
        </button>
      </form>
    </div>
  );
}

export default ChatForm;
