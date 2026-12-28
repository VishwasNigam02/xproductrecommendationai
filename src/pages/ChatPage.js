import { useEffect, useRef, useState } from "react";
import botAvatar from "../assets/bot.svg";
import ChatForm from "../components/ChatForm";
import ChatMessage from "../components/ChatMessage";
import FeedbackModal from "../components/FeedbackModal";
import StarRating from "../components/StarRating";
import { PRODUCT_NAMES } from "../getReply";

// Marks that the feedback window is for the whole chat, not for one message
const WHOLE_CHAT = "chat";

function ChatPage({ chat, isSaved, onAsk, onSave, onRateMessage, onRateChat }) {
  const { messages, hasSuggestions, rating, feedback } = chat;
  // A message index or WHOLE_CHAT, or null while the feedback window is closed
  const [feedbackTarget, setFeedbackTarget] = useState(null);
  const scrollRef = useRef(null);

  // Keeps the newest message in view
  useEffect(() => {
    scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
  }, [messages.length]);

  const isForChat = feedbackTarget === WHOLE_CHAT;
  const currentFeedback = isForChat
    ? feedback
    : messages[feedbackTarget]?.feedback;

  const handleLike = (index) =>
    onRateMessage(index, { reaction: "like", feedback: undefined });

  const handleDislike = (index) => {
    onRateMessage(index, { reaction: "dislike", rating: undefined });
    setFeedbackTarget(index);
  };

  const handleFeedback = (text) => {
    if (isForChat) onRateChat({ feedback: text });
    else onRateMessage(feedbackTarget, { feedback: text });
    setFeedbackTarget(null);
  };

  return (
    <main className="chat-page">
      <div className="scroll-area" ref={scrollRef}>
        {messages.length === 0 && (
          <div className="welcome">
            <h2>Hi, Please tell me what you want?</h2>
            <img src={botAvatar} alt="" />
            <div className="quick-choices">
              {PRODUCT_NAMES.map((name) => (
                <button key={name} type="button" onClick={() => onAsk(name)}>
                  <strong>{name}</strong>
                  <span>Get immediate AI generated response</span>
                </button>
              ))}
            </div>
          </div>
        )}

        {/* The "log" role makes screen readers read out new messages */}
        <div role="log" aria-label="Chat">
          <ul className="messages">
            {messages.map((message, index) => (
              <ChatMessage
                key={index}
                message={message}
                onLike={() => handleLike(index)}
                onDislike={() => handleDislike(index)}
                onRate={(stars) => onRateMessage(index, { rating: stars })}
              />
            ))}
          </ul>
        </div>

        {hasSuggestions && (
          <section className="chat-feedback" aria-label="Rate this conversation">
            <StarRating
              label="How was this conversation?"
              value={rating}
              onChange={(stars) => onRateChat({ rating: stars })}
            />
            {feedback && (
              <p className="feedback">
                <strong>Feedback:</strong> {feedback}
              </p>
            )}
            <button
              type="button"
              className="button outlined"
              onClick={() => setFeedbackTarget(WHOLE_CHAT)}
            >
              {feedback ? "Edit feedback" : "Add feedback"}
            </button>
          </section>
        )}
      </div>

      <p className="save-status" role="status">
        {isSaved && "This chat is saved in Previous Suggestions."}
      </p>
      <ChatForm
        hasMessages={messages.length > 0}
        onAsk={onAsk}
        onSave={onSave}
      />

      <FeedbackModal
        isOpen={feedbackTarget !== null}
        initialText={currentFeedback || ""}
        onClose={() => setFeedbackTarget(null)}
        onSubmit={handleFeedback}
      />
    </main>
  );
}

export default ChatPage;
