import { Link } from "react-router-dom";

function GiftCard({ gift }) {
  return (
    <article className="gift-card">
      <img
        className="gift-card-image"
        src={gift.image}
        alt={gift.name}
        loading="lazy"
      />
      <div className="gift-card-body">
        <h3 className="gift-card-title">{gift.name}</h3>
        <div className="gift-card-meta">
          <span className="tag">{gift.category}</span>
          <span className="tag tag-condition">{gift.condition}</span>
        </div>
        <p className="gift-card-description">{gift.description}</p>
        <Link className="gift-card-link" to={`/details/${gift._id}`}>
          View details
        </Link>
      </div>
    </article>
  );
}

export default GiftCard;
