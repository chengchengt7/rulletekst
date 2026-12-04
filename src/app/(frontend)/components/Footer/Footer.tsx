import Link from "next/link";
import Chevron from "../Chevron/Chevron";
import "./Footer.css";

export default function Footer() {
  return (
    <footer className="footer">
      <div className="container">
        <div className="footer-main">
          <div className="footer-brand">
            <Link href="/" aria-label="Rulletekst home">
              <img src="/rulletekst-logo.png" alt="Rulletekst" width={80} />
            </Link>
            <p>The film ends.<br />The conversation begins.</p>
          </div>
          <nav aria-label="Footer">
            <h5>Explore</h5>
            <ul>
              <li><Link href="/articles">Articles</Link></li>
              <li><Link href="/film-reviews">Reviews</Link></li>
              <li><Link href="/#film-nights">Film Nights</Link></li>
            </ul>
          </nav>
          <div>
            <h5>Get in touch</h5>
            <ul>
              <li><a href="mailto:contact@rulletekst.xxx">contact@rulletekst.xxx</a></li>
              <li>+47 999 99 xxx</li>
            </ul>
          </div>
        </div>
        <div className="footer-bottom">
          <p className="copyright">© {new Date().getFullYear()} Rulletekst. All rights reserved.</p>
          <a className="footer-top" href="#top">Back to top <Chevron direction="up" /></a>
        </div>
      </div>
    </footer>
  );
}
