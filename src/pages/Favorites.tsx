import {useSelector} from "react-redux";
import {type RootState} from "../app/store";
import MovieCard from "../components/MovieCard";

export default function FavoritesPage() {
    const favorites = useSelector((state: RootState) => state.favorites.movies);

    if (favorites.length === 0)
        return <p className="text-center mt-10">No favorite movies yet. Go add some!</p>;

    return (
        <div className="py-6">
            <h1 className="text-3xl font-bold text-center mb-6">Your Favorite Movies</h1>
            <div className="grid gap-4 grid-cols-2 md:grid-cols-4 p-6">
                {favorites.map(movie => (
                    <MovieCard key={movie.imdbID} movie={movie}/>
                ))}
            </div>
        </div>
    );
}
