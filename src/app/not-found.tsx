import Link from "next/link";

export default function NotFound() {
  return (
    <div className="min-h-[50vh] flex flex-col items-center justify-center text-center px-4">
      <h2 className="text-3xl font-bold text-gray-800 mb-4">404 - Not Found</h2>
      <p className="text-gray-600 mb-8">
        The movie you're looking for doesn't exist or has been removed.
      </p>
      <Link
        href="/"
        className="bg-blue-600 hover:bg-blue-700 text-white font-bold py-2 px-4 rounded"
      >
        Return to Home
      </Link>
    </div>
  );
}
