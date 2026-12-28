import { useState } from "react";
import Modal from "react-modal";
import { MdClose, MdFeedback } from "react-icons/md";

function FeedbackForm({ initialText, onClose, onSubmit }) {
  const [text, setText] = useState(initialText);

  const handleSubmit = (event) => {
    event.preventDefault();
    onSubmit(text.trim());
  };

  return (
    <form onSubmit={handleSubmit}>
      <div className="modal-top">
        <MdFeedback aria-hidden="true" />
        <h2>Provide Additional Feedback</h2>
        <button
          type="button"
          className="icon-button"
          aria-label="Close"
          onClick={onClose}
        >
          <MdClose aria-hidden="true" />
        </button>
      </div>
      <textarea
        aria-label="Your feedback"
        rows={5}
        autoFocus
        value={text}
        onChange={(event) => setText(event.target.value)}
      />
      <button type="submit" className="button">
        Submit
      </button>
    </form>
  );
}

// The form unmounts when the modal closes, so it starts fresh every time
function FeedbackModal({ isOpen, initialText, onClose, onSubmit }) {
  return (
    <Modal
      isOpen={isOpen}
      onRequestClose={onClose}
      contentLabel="Provide Additional Feedback"
      className="modal"
      overlayClassName="overlay"
    >
      <FeedbackForm
        initialText={initialText}
        onClose={onClose}
        onSubmit={onSubmit}
      />
    </Modal>
  );
}

export default FeedbackModal;
