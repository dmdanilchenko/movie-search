// src/pages/MovieDetails.tsx
import {useParams} from "react-router-dom";
import {useEffect, useState} from "react";
import Loader from "../components/Loader";
import type {FullMovie} from "../types/movie.ts";
import {Heart, Star} from "lucide-react";
import {addFavorite, removeFavorite} from "../features/favorites/favoritesSlice.ts";
import {useDispatch, useSelector} from "react-redux";
import type {RootState} from "../app/store.ts";

export function MovieDetails() {
    const {id} = useParams();
    const [movie, setMovie] = useState<FullMovie>({} as FullMovie);
    const dispatch = useDispatch();
    const favorites = useSelector((state: RootState) => state.favorites.movies);
    const isFavorite = favorites.some(f => f.imdbID === movie.imdbID);

    useEffect(() => {
        fetch(`https://www.omdbapi.com/?apikey=${import.meta.env.VITE_OMDB_API_KEY}&i=${id}&plot=full`)
            .then((res) => res.json())
            .then(setMovie);
    }, [id]);

    if (movie.Title === undefined) {
        return <Loader/>;
    }

    const toggleFavorite = (e: React.MouseEvent) => {
        e.preventDefault();
        if (isFavorite) dispatch(removeFavorite(movie.imdbID));
        else dispatch(addFavorite(movie));
    };

    const renderStars = (ratingStr?: string) => {
        if (!ratingStr || ratingStr === "N/A") {
            return <span className="text-sm text-slate-500">N/A</span>;
        }

        let ratingNum = 0;
        const s = ratingStr.trim();

        if (s.endsWith('%')) {
            const pct = parseFloat(s.replace('%', ''));
            ratingNum = isNaN(pct) ? 0 : (pct / 10); // 91% -> 9.1
        } else if (s.includes('/')) {
            const [numStr, denStr] = s.split('/');
            const num = parseFloat(numStr);
            const den = parseFloat(denStr || '');
            if (!isNaN(num) && !isNaN(den) && den > 0) {
                ratingNum = (num / den) * 10; // 76/100 -> 7.6 ; 5/10 -> 5
            } else {
                ratingNum = parseFloat(s) || 0;
            }
        } else {
            ratingNum = parseFloat(s) || 0;
        }

        ratingNum = Math.min(Math.max(ratingNum, 0), 10);

        return (
            <div className="relative inline-block flex-shrink-0">
                {Array.from({length: 5}).map((_, i) => (
                    <Star key={`empty-${i}`} size={18} color="#94a3b8" className="inline mx-0.5 mb-1"/>
                ))}
                <span className="absolute top-0 left-0 inline-block overflow-hidden whitespace-nowrap"
                      style={{width: `${(ratingNum / 10) * 100}%`}}>
                    {Array.from({length: 5}).map((_, i) => (
                        <Star key={`empty-${i}`} size={18} color="#f59e0b" fill="#f59e0b" className="inline mx-0.5 mb-1"/>
                    ))}
                </span>
            </div>
        );
    };

    return (
        <div className="py-6">
            <div className="flex flex-col md:flex-row gap-6">
                <div className="relative md:w-1/3">
                    <img src={movie.Poster} alt={movie.Title} className="w-full rounded-lg"/>
                    <button
                        onClick={toggleFavorite}
                        className={`absolute top-3 right-3 p-2 rounded-full transition ${
                            isFavorite ? "bg-red-500 text-white" : "bg-slate-200 dark:bg-slate-700"
                        }`}
                    >
                        <Heart size={18} fill={isFavorite ? "white" : "none"}/>
                    </button>
                </div>
                <div className="md:w-2/3">
                    <h1 className="text-3xl font-bold mb-3">{movie.Title}</h1>
                    <table className="w-full text-sm">
                        <tbody>
                        <tr className="border-b">
                            <th className="text-left py-2 pr-4 font-medium w-36">Type</th>
                            <td className="py-2">{movie?.Type ?? "N/A"}</td>
                        </tr>
                        <tr className="border-b">
                            <th className="text-left py-2 pr-4 font-medium">Genre</th>
                            <td className="py-2">{movie?.Genre ?? "N/A"}</td>
                        </tr>
                        <tr className="border-b">
                            <th className="text-left py-2 pr-4 font-medium">Year</th>
                            <td className="py-2">{movie?.Year ?? "N/A"}</td>
                        </tr>
                        <tr className="border-b">
                            <th className="text-left py-2 pr-4 font-medium">Country</th>
                            <td className="py-2">{movie?.Country ?? "N/A"}</td>
                        </tr>
                        <tr className="border-b">
                            <th className="text-left py-2 pr-4 font-medium">Language</th>
                            <td className="py-2">{movie?.Language ?? "N/A"}</td>
                        </tr>
                        <tr className="border-b">
                            <th className="text-left py-2 pr-4 font-medium">Production</th>
                            <td className="py-2">{movie?.Production ?? "N/A"}</td>
                        </tr>
                        <tr className="border-b">
                            <th className="text-left py-2 pr-4 font-medium">Director</th>
                            <td className="py-2">{movie?.Director ?? "N/A"}</td>
                        </tr>
                        <tr className="border-b">
                            <th className="text-left py-2 pr-4 font-medium">Actors</th>
                            <td className="py-2">{movie?.Actors ?? "N/A"}</td>
                        </tr>
                        <tr className="border-b">
                            <th className="text-left py-2 pr-4 font-medium">Awards</th>
                            <td className="py-2">{movie?.Awards ?? "N/A"}</td>
                        </tr>
                        <tr className="border-b">
                            <th className="text-left py-2 pr-4 font-medium">Plot</th>
                            <td className="py-2">{movie?.Plot ?? "N/A"}</td>
                        </tr>
                        <tr className="border-b">
                            <th className="text-left py-2 pr-4 font-medium w-36">IMDb</th>
                            <td className="py-2">
                                <div className="flex items-center gap-1">
                                    {movie.imdbRating!=='N/A' && renderStars(movie.imdbRating)}
                                    <span
                                        className="text-sm text-slate-500">{movie.imdbRating} {movie.imdbVotes && `(${movie.imdbVotes} votes)`}</span>
                                </div>
                            </td>
                        </tr>
                        {movie.Ratings?.map((rating) => (
                            <tr key={rating.Source} className="border-b">
                                <th className="text-left py-2 pr-4 font-medium w-36">{rating.Source}</th>
                                <td className="py-2">
                                    <div className="flex items-center gap-1">
                                        {renderStars(rating.Value)}
                                        <span
                                            className="text-sm text-slate-500"> {rating.Value}</span>
                                    </div>
                                </td>
                            </tr>
                        ))}
                        </tbody>
                    </table>

                </div>
            </div>
        </div>
    );
}