import Link from "next/link";
import HeaderTickets from "./HeaderTickets";
import HeaderNav from "./HeaderNav";
import "./Header.css";

export default function Header() {
  return (
    <header>
      <Link href="/">
        <img src="/rulletekst-logo.png" alt="Rulletekst" />
      </Link>
      <HeaderNav><HeaderTickets /></HeaderNav>
    </header>
  );
}
