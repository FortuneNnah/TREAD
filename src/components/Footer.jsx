import { Link } from "react-router-dom";

export default function Footer() {
  return (
    <footer className="footer">
      <p className="footer__word" aria-hidden="true">Tread.</p>
      <div className="footer__cols">
        <div>
          <h4>Shop</h4>
          <Link to="/shop">All shoes</Link>
          <Link to="/shop?gender=men">Men</Link>
          <Link to="/shop?gender=women">Women</Link>
        </div>
        <div>
          <h4>Company</h4>
          <Link to="/about">About</Link>
          <Link to="/contact">Contact</Link>
        </div>
        <div>
          <h4>Follow</h4>
          <a href="#instagram">Instagram</a>
          <a href="#x">X</a>
          <a href="#tiktok">TikTok</a>
        </div>
      </div>
      <p className="footer__legal">© {new Date().getFullYear()} TREAD. Free returns for 60 days.</p>
    </footer>
  );
}