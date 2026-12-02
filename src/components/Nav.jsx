import { Link } from "react-router-dom";

export default function Nav({ className = "" }) {
  return (
    <nav className={className} aria-label="Main">
      <Link to="/shop">Shop</Link>
      <Link to="/shop?gender=men">Men +</Link>
      <Link to="/shop?gender=women">Women +</Link>
      <Link to="/#about">About</Link>
      <Link to="/contact">Contact</Link>
    </nav>
  );
}
