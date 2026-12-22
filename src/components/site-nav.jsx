"use client";
import Link from "next/link";
import { useState } from "react";
import { Bars3Icon, XMarkIcon } from "@heroicons/react/24/outline";

const links = [
  ["Journey", "#journey"],
  ["Toolbox", "#toolbox"],
  ["Projects", "#projects"],
  ["Writing", "#writing"],
  ["Contact", "#contact"],
];

export default function SiteNav() {
  const [open, setOpen] = useState(false);
  const close = () => setOpen(false);
  return (
    <nav className="site-nav" aria-label="Main">
      <Link href="#journey" className="nav-name" onClick={close}>Fern Nichanun</Link>
      <button className="nav-toggle" aria-expanded={open} aria-controls="nav-list" aria-label={open ? "Close menu" : "Open menu"} onClick={() => setOpen(!open)}>
        {open ? <XMarkIcon width={22} /> : <Bars3Icon width={22} />}
      </button>
      <ul id="nav-list" className={open ? "is-open" : ""}>
        {links.map(([label, href]) => (
          <li key={href}><a href={href} onClick={close}>{label}</a></li>
        ))}
      </ul>
    </nav>
  );
}
