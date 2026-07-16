import Link from "next/link";

// Visas när sidan inte finns
export default function NotFound() {
  return (
    <main className="flex min-h-screen flex-col items-center justify-center bg-zinc-950 text-white">
      <h1 className="text-5xl font-bold">404</h1>

      <p className="mt-4 text-zinc-300">
        Sidan kunde inte hittas.
      </p>
      <Link href="/" className="mt-8 text-cyan-300 underline">
        Gå tillbaka till startsidan
      </Link>
    </main>
  );
}
