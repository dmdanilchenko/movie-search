import React, {useEffect, useState} from "react";
import {setFilters} from "../features/movies/moviesSlice";
import {useDispatch} from "react-redux";
import type {AppDispatch} from "../app/store.ts";
import {useSearchParams} from "react-router-dom";

type Filters = {
    type: string;
    year: string;
};

const AdvancedSearch: React.FC = () => {
    const [showAdvanced, setShowAdvanced] = useState(false);
    const dispatch = useDispatch<AppDispatch>();
    const [searchParams, setSearchParams] = useSearchParams();

    const getFiltersFromParams = (params: URLSearchParams): Filters => ({
        type: params.get("type") ?? "",
        year: params.get("year") ?? "",
    });

    useEffect(() => {
        const initial = getFiltersFromParams(searchParams);
        dispatch(setFilters(initial));
    }, []);

    const applyFilters = (newFilters: Filters) => {
        dispatch(setFilters(newFilters));
        const merged = new URLSearchParams(searchParams);

        Object.entries(newFilters).forEach(([k, v]) => {
            if (v) merged.set(k, v);
            else merged.delete(k);
        });

        setSearchParams(merged);
    };

    const handleChange = (
        e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>
    ) => {
        const {name, value} = e.target;
        const current = getFiltersFromParams(searchParams);
        const updated = {...current, [name]: value};
        applyFilters(updated);
    };

    const currentFilters = getFiltersFromParams(searchParams);

    return (
        <div className="mb-4 max-w-md mx-auto">
            <div className="flex gap-2 mb-4 justify-center items-center max-w-md">
                <h3 className="font-semibold text-lg">Advanced Search</h3>
                <button
                    className="bg-gray-600 text-white px-3 py-1 rounded-md hover:bg-gray-700 text-sm"
                    onClick={() => setShowAdvanced((prev) => !prev)}
                >
                    {showAdvanced ? "Hide Filters" : "Show Filters"}
                </button>
            </div>
            <div className="flex justify-center">
                {showAdvanced && <div className="w-full">
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                        <select
                            name="type"
                            value={currentFilters.type}
                            onChange={handleChange}
                            className="border rounded-md p-2 dark:bg-slate-800 dark:border-slate-600 dark:text-white"
                        >
                            <option value="">All Types</option>
                            <option value="movie">Movies</option>
                            <option value="series">Series</option>
                            <option value="episode">Episodes</option>
                        </select>

                        <input
                            type="number"
                            name="year"
                            placeholder="Year (e.g., 2020)"
                            value={currentFilters.year}
                            onChange={handleChange}
                            className="border rounded-md p-2 dark:bg-slate-800 dark:border-slate-600 dark:text-white"
                        />
                    </div>
                </div>}
            </div>
        </div>
    );
};

export default AdvancedSearch;