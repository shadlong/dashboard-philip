import Link from "next/link";

export default function Home() {
  return (
    <div className="font-sans grid items-center justify-items-center min-h-screen p-8">
      <Link 
        href="/dashboard"
        className="rounded-full border border-solid border-blue-500 bg-blue-500 text-white transition-colors flex items-center justify-center hover:bg-blue-600 font-medium text-sm sm:text-base h-10 sm:h-12 px-6 sm:px-8"
      >
        Go to Student Dashboard →
      </Link>
    </div>
  );
}
