import { reviews } from "../Reviews";

export default function Reviews() {
  return (
    <section className="section" id="reviews">
      <h2 className="section__title">What people say</h2>
      <div className="reviews">
        {reviews.map((r) => (
          <figure className="review" key={r.id}>
            <div className="review__stars" role="img" aria-label={`${r.rating} out of 5 stars`}>
              {"★".repeat(r.rating)}{"☆".repeat(5 - r.rating)}
            </div>
            <blockquote>{r.text}</blockquote>
            <figcaption>{r.name} · {r.product}</figcaption>
          </figure>
        ))}
      </div>
    </section>
  );
}