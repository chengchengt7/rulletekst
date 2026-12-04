import Link from "next/link";
import HeaderTickets from "./HeaderTickets";
import HeaderNav from "./HeaderNav";
import NavLink from "./NavLink";
import "./Header.css";

export default function Header() {
  return (
    <header>
      <Link href="/">
        <img
          src="/rulletekst-logo.png"
          alt="logo"
        />
      </Link>
      <HeaderNav>
        <ul>
          <li><NavLink href="/articles">Articles</NavLink></li>
          <li><NavLink href="/film-reviews">Reviews</NavLink></li>
          <li><NavLink href="/#film-nights" activePath="/film-nights">Film Nights</NavLink></li>
          <li><HeaderTickets /></li>
        </ul>
      </HeaderNav>
    </header>
  )
}
