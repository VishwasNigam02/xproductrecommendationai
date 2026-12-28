import { useId } from "react";
import { MdStar, MdStarBorder } from "react-icons/md";

const STARS = [1, 2, 3, 4, 5];

const getStarIcon = (star, value) =>
  star <= value ? (
    <MdStar aria-hidden="true" />
  ) : (
    <MdStarBorder className="empty-star" aria-hidden="true" />
  );

// Shows the stars only, unless onChange is given to choose a rating
function StarRating({ label, value = 0, onChange }) {
  const name = useId();

  if (!onChange) {
    return (
      <span className="stars" role="img" aria-label={`Rated ${value} out of 5`}>
        {STARS.map((star) => (
          <span key={star}>{getStarIcon(star, value)}</span>
        ))}
      </span>
    );
  }

  return (
    <fieldset className="rating">
      <legend>{label}</legend>
      <div className="stars">
        {STARS.map((star) => (
          <label key={star}>
            <input
              type="radio"
              name={name}
              className="hidden-input"
              aria-label={star === 1 ? "1 star" : `${star} stars`}
              checked={star === value}
              onChange={() => onChange(star)}
            />
            {getStarIcon(star, value)}
          </label>
        ))}
      </div>
    </fieldset>
  );
}

export default StarRating;
