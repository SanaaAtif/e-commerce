import { FaStar, FaRegStar } from "react-icons/fa6";
import { FaRegStarHalfStroke } from "react-icons/fa6";

// Renders 5 stars based on a rating between 0 and 5.
export default function Stars({ rating = 4.5 }) {
  const rounded = Math.round(rating * 2) / 2;
  return (
    <div className="stars">
      {[1, 2, 3, 4, 5].map((n) => {
        if (rounded >= n) return <FaStar key={n} />;
        if (rounded === n - 0.5) return <FaRegStarHalfStroke key={n} />;
        return <FaRegStar key={n} />;
      })}
    </div>
  );
}
