import Link from "next/link";

export default function Navbar() {
  return (
    <header>
      <div className="logo">ArusugiNz</div>
        <nav>
          <ul>
            <li><Link href="/" className="link">Home</Link></li>
            <li><Link href="/About" className="link">About</Link></li>
            <li><Link href="/Projects" className="link">Projects</Link></li>
            <li><Link href="/Skills" className="link">Skills</Link></li>
            <li><Link href="/Contact" className="link">Contact</Link></li>
          </ul>
        </nav>
    </header>
  );
}
