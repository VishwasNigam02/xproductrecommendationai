import {
  MdOutlineThumbDown,
  MdOutlineThumbUp,
  MdThumbDown,
  MdThumbUp,
} from "react-icons/md";
import botAvatar from "../assets/bot.svg";
import userAvatar from "../assets/user.svg";
import StarRating from "./StarRating";

const formatTime = (time) =>
  new Date(time).toLocaleTimeString("en-US", {
    hour: "2-digit",
    minute: "2-digit",
  });

// Turns the web address inside a suggestion into a link
const addLinks = (text) =>
  text.split(/(https:\/\/\S+)/).map((part) =>
    part.startsWith("https://") ? (
      <a key={part} href={part} target="_blank" rel="noreferrer">
        {part}
      </a>
    ) : (
      part
    )
  );

// Without the onLike, onDislike and onRate functions, the message only shows the feedback it already has
function ChatMessage({ message, onLike, onDislike, onRate }) {
  const { sender, text, time, reaction, rating, feedback } = message;
  const isBot = sender === "bot";
  const isLiked = reaction === "like";
  const isDisliked = reaction === "dislike";
  const canReact = isBot && Boolean(onLike);

  return (
    <li className="message">
      <img src={isBot ? botAvatar : userAvatar} alt="" />
      <div>
        <p className="sender">{isBot ? "Product Recommendation AI" : "You"}</p>
        <p>{isBot ? addLinks(text) : text}</p>
        <div className="message-footer">
          <time dateTime={new Date(time).toISOString()}>{formatTime(time)}</time>
          {canReact && (
            <span className={reaction ? "reactions chosen" : "reactions"}>
              <button
                type="button"
                className="icon-button"
                aria-label="Like this response"
                aria-pressed={isLiked}
                onClick={onLike}
              >
                {isLiked ? <MdThumbUp /> : <MdOutlineThumbUp />}
              </button>
              <button
                type="button"
                className="icon-button"
                aria-label="Dislike this response"
                aria-pressed={isDisliked}
                onClick={onDislike}
              >
                {isDisliked ? <MdThumbDown /> : <MdOutlineThumbDown />}
              </button>
            </span>
          )}
          {!canReact && isLiked && <MdThumbUp role="img" aria-label="Liked" />}
          {!canReact && isDisliked && (
            <MdThumbDown role="img" aria-label="Disliked" />
          )}
        </div>
        {canReact && isLiked && (
          <StarRating
            label="Rate this response:"
            value={rating}
            onChange={onRate}
          />
        )}
        {!canReact && rating && <StarRating value={rating} />}
        {feedback && (
          <p className="feedback">
            <strong>Feedback:</strong> {feedback}
          </p>
        )}
      </div>
    </li>
  );
}

export default ChatMessage;
