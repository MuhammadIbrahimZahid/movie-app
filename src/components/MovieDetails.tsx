"use client";

import { useState } from "react";
import Image from "next/image";
import type { MovieDetails as MovieDetailsType } from "@/lib/api";

interface MovieDetailsProps {
  movie: MovieDetailsType;
}

export default function MovieDetails({ movie }: MovieDetailsProps) {
  const [imgSrc, setImgSrc] = useState<string>(
    movie.Poster && movie.Poster !== "N/A" ? movie.Poster : "/placeholder.svg"
  );
  const [imgError, setImgError] = useState<boolean>(false);

  const handleImageError = () => {
    // Only set the fallback image if we haven't already tried to load it
    if (!imgError) {
      setImgSrc("/placeholder.svg");
      setImgError(true);
    }
    // If we've already tried the fallback and it failed, do nothing to prevent infinite loops
  };

  return (
    <div className="bg-white rounded-lg shadow-lg overflow-hidden">
      <div className="md:flex">
        <div className="md:flex-shrink-0 relative h-96 md:h-auto md:w-1/3 bg-gray-200">
          <Image
            src={imgSrc || "/placeholder.svg"}
            alt={`${movie.Title} poster`}
            fill
            sizes="(max-width: 768px) 100vw, 33vw"
            className="object-cover w-full h-full"
            priority
            onError={handleImageError}
          />
        </div>
        <div className="p-8 md:w-2/3">
          <div className="flex justify-between items-start">
            <h1 className="text-2xl font-bold text-gray-900 mb-2">
              {movie.Title}
            </h1>
            <div className="bg-yellow-400 text-yellow-900 px-3 py-1 rounded-full text-sm font-semibold">
              {movie.imdbRating} / 10
            </div>
          </div>

          <div className="text-sm text-gray-600 mb-4">
            {movie.Year} • {movie.Rated} • {movie.Runtime}
          </div>

          <div className="mb-6">
            <h2 className="text-lg font-semibold text-gray-900 mb-2">Plot</h2>
            <p className="text-gray-700">{movie.Plot}</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-6">
            <div>
              <h2 className="text-lg font-semibold text-gray-900 mb-2">Cast</h2>
              <p className="text-gray-700">{movie.Actors}</p>
            </div>
            <div>
              <h2 className="text-lg font-semibold text-gray-900 mb-2">
                Director
              </h2>
              <p className="text-gray-700">{movie.Director}</p>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <h2 className="text-lg font-semibold text-gray-900 mb-2">
                Genre
              </h2>
              <div className="flex flex-wrap gap-2">
                {movie.Genre.split(", ").map((genre) => (
                  <span
                    key={genre}
                    className="bg-blue-100 text-blue-800 px-2 py-1 rounded text-sm"
                  >
                    {genre}
                  </span>
                ))}
              </div>
            </div>
            <div>
              <h2 className="text-lg font-semibold text-gray-900 mb-2">
                Awards
              </h2>
              <p className="text-gray-700">{movie.Awards}</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
