"use client";

import { useState, useEffect } from "react";
import Image from "next/image";
import Link from "next/link";
import type { Movie } from "@/lib/api";

interface MovieCardProps {
  movie: Movie;
}

export default function MovieCard({ movie }: MovieCardProps) {
  const [imgSrc, setImgSrc] = useState<string>("/placeholder.svg");
  const [imgError, setImgError] = useState<boolean>(false);

  // useEffect to set the image source based on the movie poster
  useEffect(() => {
    // Set the image source based on the movie poster
    setImgSrc(
      movie.Poster && movie.Poster !== "N/A" ? movie.Poster : "/placeholder.svg"
    );
  }, [movie.Poster]);

  const handleImageError = () => {
    // Only set the fallback image if we haven't already tried to load it
    if (!imgError) {
      setImgSrc("/placeholder.svg");
      setImgError(true);
    }
  };

  return (
    <Link href={`/movie/${movie.imdbID}`} className="group">
      <div className="bg-white rounded-lg shadow-md overflow-hidden transition-transform duration-200 hover:scale-105 h-full flex flex-col">
        <div className="relative h-80 w-full bg-gray-200">
          <Image
            src={imgSrc || "/placeholder.svg"}
            alt={`${movie.Title} poster`}
            fill
            sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
            className="object-cover"
            priority={false}
            onError={handleImageError}
          />
        </div>
        <div className="p-4 flex-grow">
          <h3 className="text-lg font-semibold text-gray-800 group-hover:text-blue-600 transition-colors duration-200">
            {movie.Title}
          </h3>
          <p className="text-gray-600">{movie.Year}</p>
        </div>
      </div>
    </Link>
  );
}
