import {useEffect, useState} from "react";
import {useDispatch, useSelector} from "react-redux";
import {useSearchParams} from "react-router-dom";
import {type RootState, type AppDispatch} from "../app/store";
import {
    setQuery,
    setResults,
    addResults,
    setPage,
} from "../features/movies/moviesSlice";
import MovieCard from "../components/MovieCard";
import SearchBar from "../components/SearchBar.tsx";
import AdvancedSearch from "../components/AdvancedSearch";
import Loader from "../components/Loader";

export default function MoviesList() {
    const dispatch = useDispatch<AppDispatch>();
    const {query, results, page, filters} = useSelector((state: RootState) => state.movies);
    const [isLoading, setIsLoading] = useState(false);
    const [isError, setIsError] = useState(false);
    const [searchParams, setSearchParams] = useSearchParams();
    const urlQuery = searchParams.get("q") || "";
    const urlType = searchParams.get("type") || "";
    const urlYear = searchParams.get("year") || "";

    async function fetchMovies(newQuery?: string, newPage = 1) {
        const q = newQuery ?? query,
            type = urlType ?? filters.type,
            year = urlYear ?? filters.year;

        if (!q) return;
        setIsError(false);
        setIsLoading(true);
        try {
            const res = await fetch(
                `https://www.omdbapi.com/?apikey=${import.meta.env.VITE_OMDB_API_KEY}&s=${encodeURIComponent(q)}&page=${newPage}` +
                `${type ? `&type=${type}` : ""}` +
                `${year ? `&y=${year}` : ""}`
            );
            const data = await res.json();

            if (data.Response === "True") {
                if (newPage === 1) {
                    dispatch(setResults(data.Search));
                } else {
                    dispatch(addResults(data.Search));
                }
                dispatch(setQuery(q));

                const merged = new URLSearchParams(searchParams);
                merged.set("q", q);

                setSearchParams(merged);
                dispatch(setPage(newPage));
            } else if (data.Response === "False") {
                if (newPage === 1) {
                    dispatch(setResults([]));
                }
                setIsError(true);
            }
        } finally {
            setIsLoading(false);
        }
    }

    function handleLoadMore() {
        fetchMovies(undefined, page + 1);
    }

    useEffect(() => {
        if (urlQuery && results.length === 0) {
            dispatch(setQuery(urlQuery));
            fetchMovies(urlQuery, 1);
        }
    }, []);

    return (
        <div className="py-6">
            <h1 className="text-3xl font-bold text-center mb-6">Movie Search</h1>
            <SearchBar onChange={(value) => dispatch(setQuery(value))} value={query}
                       onSubmit={() => fetchMovies(query, 1)}/>
            <AdvancedSearch/>
            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
                {results.map((movie) => (
                    <MovieCard key={movie.imdbID} movie={movie}/>
                ))}
            </div>
            {isLoading && <Loader/>}
            {isError && <p className="text-red-500 text-center mt-4">Movie not found!</p>}

            {results.length > 0 && (
                <button
                    onClick={handleLoadMore}
                    className="mt-6 bg-blue-600 text-white px-4 py-2 rounded-md hover:bg-blue-700 block mx-auto">
                    Load more
                </button>
            )}
        </div>
    );
}