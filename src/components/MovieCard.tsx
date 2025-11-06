import {type RootState} from "../app/store";
import {Heart} from "lucide-react";
import {Link} from "react-router-dom";
import {useDispatch, useSelector} from "react-redux";
import {addFavorite, removeFavorite} from "../features/favorites/favoritesSlice";
import type {Movie} from "../types/movie";

export default function MovieCard({movie}: { movie: Movie }) {
    const dispatch = useDispatch();
    const favorites = useSelector((state: RootState) => state.favorites.movies);
    const isFavorite = favorites.some(f => f.imdbID === movie.imdbID);

    const toggleFavorite = (e: React.MouseEvent) => {
        e.preventDefault();
        if (isFavorite) dispatch(removeFavorite(movie.imdbID));
        else dispatch(addFavorite(movie));
    };
    return (
        <Link
            to={`/movie/${movie.imdbID}`}
            className="relative bg-white rounded-lg shadow-md overflow-hidden hover:shadow-lg transition-all dark:bg-slate-800"
        >
            <img
                src={movie.Poster !== "N/A" ? movie.Poster : "/no-image.png"}
                alt={movie.Title}
                className="aspect-[2/3] w-full object-cover"
            />
            <div className="p-3">
                <p className="text-sm text-gray-600 dark:text-neutral-300">{movie.Type}</p>
                <h2 className="text-lg font-semibold">{movie.Title}</h2>
                <p className="text-sm text-gray-600 dark:text-neutral-300">{movie.Year}</p>
            </div>
            <button
                onClick={toggleFavorite}
                className={`absolute top-3 right-3 p-2 rounded-full transition ${
                    isFavorite ? "bg-red-500 text-white" : "bg-slate-200 dark:bg-slate-700"
                }`}
            >
                <Heart size={18} fill={isFavorite ? "white" : "none"}/>
            </button>
        </Link>
    );
}
