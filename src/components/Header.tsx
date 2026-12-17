import Link from "next/link";
import Portrait from "./Portrait";

export default function Header({ home, current }: { home?: boolean; current?: "about" | "resume" }) {
  return (
    <header className={home ? "head head-home" : "head"}>
      <Link href="/" className="head-id">
        <Portrait />
        hrihaan bhutani
      </Link>
      <nav aria-label="Main" className="head-links">
        <Link href="/#work">work</Link>
        <Link href="/about" aria-current={current === "about" ? "page" : undefined}>
          about
        </Link>
        <Link href="/resume" aria-current={current === "resume" ? "page" : undefined}>
          résumé
        </Link>
      </nav>
    </header>
  );
}
