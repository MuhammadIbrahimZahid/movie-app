import Link from "next/link";
import { notFound } from "next/navigation";
import { getMovieDetails } from "@/lib/api";
import MovieDetails from "@/components/MovieDetails";

interface MoviePageProps {
  params: { id: string };
}

export default async function MoviePage({ params }: MoviePageProps) {
  const movie = await getMovieDetails(params.id);

  if (!movie) {
    notFound();
  }

  return (
    <div>
      <div className="mb-6">
        <Link
          href="/"
          className="text-blue-600 hover:text-blue-800 flex items-center"
        >
          ← Back to search
        </Link>
      </div>

      <MovieDetails movie={movie} />
    </div>
  );
}
