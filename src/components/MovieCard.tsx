
interface MovieCardProps {
  movie: any; 
}

export default function MovieCard({ movie }: MovieCardProps) {
  if (!movie) return null;
  if (movie.error)
    return <p className="mt-6 text-red-500">{movie.error}</p>;

  return (
    <div className="card bg-red-500 shadow-xl p-1 max-w-sm">
        <figure>
            <img
            src={`https://image.tmdb.org/t/p/w300${movie.poster_path}`}
            alt={movie.title}
            className="rounded-lg"
            />
        </figure>
        <div className="card-body items-center text-center">
            <h2 className="card-title">{movie.title}</h2>
            <p className="text-gray-600">{movie.release_date}</p>
            <p>⭐ {movie.vote_average}</p>
            {/* <p className="text-sm">{movie.overview}</p> */}
        </div>
    </div>
  );
}
