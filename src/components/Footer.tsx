import Link from 'next/link';

export default function Footer() {
  return (
    <footer className="border-t border-gray-200 bg-white text-gray-700 text-xs">
      <div className="max-w-7xl mx-auto px-6 py-6 flex flex-wrap items-center justify-between gap-4">
        <p className="font-medium text-gray-800">
          © {new Date().getFullYear()} Ammerlaan Stef Architecture — Tous droits réservés.
        </p>

        <div className="flex flex-wrap items-center gap-6">
          <Link href="/mentions-legales" className="underline hover:text-gray-900">
            Mentions légales
          </Link>
        </div>
      </div>
    </footer>
  );
}