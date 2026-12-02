const LABELS = { men: "Men", women: "Women", unisex: "Unisex" };

export default function ProductCard({ product: p }) {
  return (
    <article className="product">
      <div className={`product__media product__media--${p.tint}`}>
        <img src={p.image} alt={`${p.name} sneakers`} />
        <span className="product__tag">{LABELS[p.gender]}</span>
      </div>
      <div className="product__info">
        <h3>{p.name}</h3>
        <p>{p.type}</p>
        <span className="product__price">${p.price}</span>
      </div>
    </article>
  );
}