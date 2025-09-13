import React, { Suspense } from "react";
import { Movie, searchMovies } from "@/lib/api";
import SearchForm from "@/components/SearchForm";
const MovieGrid = React.lazy(() => import("@/components/MovieGrid"));

interface HomePageProps {
  searchParams: { query?: string; page?: string };
}

export default async function HomePage({ searchParams }: HomePageProps) {
  // Await searchParams to handle asynchronous resolution
  const { query, page } = await searchParams;

  const queryString = query || "";
  const pageNumber = Number.parseInt(page || "1", 10);

  let movies: Movie[] = [];
  let error = null;

  if (queryString) {
    const result = await searchMovies(queryString, pageNumber);

    if (result.Response === "True" && result.Search) {
      movies = result.Search;
    } else {
      error = result.Error || "No movies found";
    }
  }

  return (
    <div>
      <h2 className="text-2xl font-semibold text-center mb-6">
        Find Your Favorite Movies
      </h2>
      <SearchForm />

      <Suspense fallback={<div className="text-center py-10">Loading...</div>}>
        {queryString && (
          <div className="mb-6">
            <h3 className="text-xl font-medium mb-4">
              {movies.length > 0
                ? `Search results for "${queryString}"`
                : `No results found for "${queryString}"`}
            </h3>

            {error ? (
              <div
                className="bg-red-100 border border-red-400 text-red-700 px-4 py-3 rounded relative"
                role="alert"
              >
                <span className="block sm:inline">{error}</span>
              </div>
            ) : (
              <MovieGrid movies={movies} />
            )}
          </div>
        )}

        {!queryString && (
          <div className="text-center py-10">
            <p className="text-gray-600">
              Enter a movie title to start searching
            </p>
          </div>
        )}
      </Suspense>
    </div>
  );
}
