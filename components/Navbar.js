import Link from "next/link";

export default function Navbar() {
  return (
    <nav className="w-full flex items-center justify-between px-8 py-4 bg-white shadow-sm">
      <Link href="/" className="text-x1 font-bold text-blue-600">
        MyApp
      </Link>
      <div className="flex gap-6">
        <Link href="/" className="text-gray-600 hover:text-blue-600">
          Home
        </Link>
        <Link href="/about" className="text-gray-600 hover:text-blue-600">
          About
        </Link>
      </div>
    </nav>
  );
}
