import {createSlice, type PayloadAction} from "@reduxjs/toolkit";

import {type Movie} from "../../types/movie";

interface MoviesState {
    query: string;
    results: Movie[];
    page: number;
    filters: SearchFilters;
}

interface SearchFilters {
    type?: string;
    year?: string;
}

const initialState: MoviesState = {
    query: "",
    results: [],
    page: 1,
    filters: {type: "", year: ""},
};


const moviesSlice = createSlice({
    name: "movies",
    initialState,
    reducers: {
        setQuery: (state, action: PayloadAction<string>) => {
            state.query = action.payload;
        },
        setResults: (state, action: PayloadAction<Movie[]>) => {
            state.results = action.payload;
        },
        addResults: (state, action: PayloadAction<Movie[]>) => {
            state.results = [...state.results, ...action.payload];
        },
        setPage: (state, action: PayloadAction<number>) => {
            state.page = action.payload;
        },
        clearResults: (state) => {
            state.results = [];
            state.page = 1;
        },
        setFilters(state, action: PayloadAction<Partial<SearchFilters>>) {
            return {
                ...state,
                filters: {
                    ...state.filters,
                    ...action.payload,
                },
            };
        },
        clearFilters(state) {
            state.filters.type = "";
            state.filters.year = "";
        },
    },
});

export const {setQuery, setResults, addResults, setPage, setFilters, clearFilters} =
    moviesSlice.actions;

export default moviesSlice.reducer;
