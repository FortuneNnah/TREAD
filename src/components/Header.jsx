import { Link } from "react-router-dom";
import Nav from "./Nav";

export default function Header() {
  return (
    <header className="site-header">
      <Link to="/" className="site-header__logo">Tread</Link>
      <Nav className="site-nav" />
    </header>
  );
}