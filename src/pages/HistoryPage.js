import { useState } from "react";
import ChatMessage from "../components/ChatMessage";
import StarRating from "../components/StarRating";

const RATINGS = [1, 2, 3, 4, 5];

const getDayTitle = (time) => {
  const yesterday = new Date();
  yesterday.setDate(yesterday.getDate() - 1);

  const day = new Date(time).toDateString();
  if (day === new Date().toDateString()) return "Today's chats";
  if (day === yesterday.toDateString()) return "Yesterday's chats";
  return new Date(time).toLocaleDateString("en-US", { dateStyle: "long" });
};

// A chat matches if the whole chat or any single response got this rating
const hasRating = (chat, rating) =>
  chat.rating === rating ||
  chat.messages.some((message) => message.rating === rating);

function HistoryPage({ history }) {
  // 0 means all ratings
  const [ratingFilter, setRatingFilter] = useState(0);

  // The newest chat comes first. The id is the time when the chat started.
  const shownChats = history
    .filter((chat) => ratingFilter === 0 || hasRating(chat, ratingFilter))
    .reverse();
  const dayTitles = [...new Set(shownChats.map((chat) => getDayTitle(chat.id)))];

  return (
    <main className="scroll-area history">
      <h2>Previous Suggestions</h2>
      <label>
        Filter by rating
        <select
          value={ratingFilter}
          onChange={(event) => setRatingFilter(Number(event.target.value))}
        >
          <option value={0}>All Ratings</option>
          {RATINGS.map((rating) => (
            <option key={rating} value={rating}>
              {rating === 1 ? "1 Star" : `${rating} Stars`}
            </option>
          ))}
        </select>
      </label>

      <p role="status">
        {history.length === 0 && "You have no saved chats yet."}
        {history.length > 0 &&
          shownChats.length === 0 &&
          "No saved chats have this rating."}
      </p>

      {dayTitles.map((title) => (
        <section key={title}>
          <h3>{title}</h3>
          {shownChats
            .filter((chat) => getDayTitle(chat.id) === title)
            .map((chat) => (
              <article key={chat.id} className="saved-chat">
                <ul className="messages">
                  {chat.messages.map((message, index) => (
                    <ChatMessage key={index} message={message} />
                  ))}
                </ul>
                {(chat.rating || chat.feedback) && (
                  <div className="chat-feedback">
                    {chat.rating && (
                      <p>
                        Conversation rating: <StarRating value={chat.rating} />
                      </p>
                    )}
                    {chat.feedback && (
                      <p className="feedback">
                        <strong>Feedback:</strong> {chat.feedback}
                      </p>
                    )}
                  </div>
                )}
              </article>
            ))}
        </section>
      ))}
    </main>
  );
}

export default HistoryPage;
