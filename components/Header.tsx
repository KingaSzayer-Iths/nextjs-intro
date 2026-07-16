// Importerar Link från Next.js
import Link from "next/link";



const links = [
  { href: "/about", label: "About" },
  { href: "/contact", label: "Contact" },
];


// Skapar Header komponenten
export default function Header() {
  return (
    // Huvudmeny
    <header className="absolute left-0 top-0 z-20 w-full border-b border-zinc-600 px-6 py-3 backdrop-blur-lg">
      <nav className="mx-auto flex max-w-6xl items-center justify-between">
        {/* Logga */}
        <Link href="/" className="text-xl font-extrabold text-white">
          Evently
        </Link>

        {/* Menylänkar */}
        <div className="flex gap-6 text-sm font-semibold uppercase text-zinc-200">
          {links.map((link) => (
            <Link href={link.href} key={link.href} className="hover:text-cyan-300">
              {link.label}
            </Link>
          ))}

        </div>
      </nav>
    </header>
  );
}

