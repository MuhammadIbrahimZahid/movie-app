// Types for our API responses
export interface Movie {
  imdbID: string;
  Title: string;
  Year: string;
  Poster: string;
  Type: string;
}

export interface MovieSearchResponse {
  Search?: Movie[];
  totalResults?: string;
  Response: string;
  Error?: string;
}

export interface MovieDetails extends Movie {
  Rated: string;
  Released: string;
  Runtime: string;
  Genre: string;
  Director: string;
  Writer: string;
  Actors: string;
  Plot: string;
  Language: string;
  Country: string;
  Awards: string;
  Ratings: Array<{ Source: string; Value: string }>;
  Metascore: string;
  imdbRating: string;
  imdbVotes: string;
  DVD: string;
  BoxOffice: string;
  Production: string;
  Website: string;
  Response: string;
}

const API_KEY = process.env.NEXT_PUBLIC_OMDB_API_KEY;
const API_URL = "https://www.omdbapi.com/";

// Search for movies by title
export async function searchMovies(
  query: string,
  page = 1
): Promise<MovieSearchResponse> {
  try {
    const response = await fetch(
      `${API_URL}?apikey=${API_KEY}&s=${encodeURIComponent(
        query
      )}&page=${page}&type=movie`
    );

    if (!response.ok) {
      throw new Error("Failed to fetch movies");
    }

    return await response.json();
  } catch (error) {
    console.error("Error searching movies:", error);
    return { Response: "False", Error: "Failed to fetch movies" };
  }
}

// Get detailed information about a specific movie
export async function getMovieDetails(
  id: string
): Promise<MovieDetails | null> {
  try {
    const response = await fetch(
      `${API_URL}?apikey=${API_KEY}&i=${id}&plot=full`
    );

    if (!response.ok) {
      throw new Error("Failed to fetch movie details");
    }

    const data = await response.json();

    if (data.Response === "False") {
      throw new Error(data.Error || "Movie not found");
    }

    return data;
  } catch (error) {
    console.error("Error fetching movie details:", error);
    return null;
  }
}
