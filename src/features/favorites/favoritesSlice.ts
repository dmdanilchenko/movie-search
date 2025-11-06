import { createSlice, type PayloadAction } from "@reduxjs/toolkit";
import { type Movie } from "../../types/movie";

interface FavoritesState {
    movies: Movie[];
}

const initialState: FavoritesState = {
    movies: JSON.parse(localStorage.getItem("favorites") || "[]"),
};

const favoritesSlice = createSlice({
    name: "favorites",
    initialState,
    reducers: {
        addFavorite: (state, action: PayloadAction<Movie>) => {
            if (!state.movies.some(m => m.imdbID === action.payload.imdbID)) {
                state.movies.push(action.payload);
                localStorage.setItem("favorites", JSON.stringify(state.movies));
            }
        },
        removeFavorite: (state, action: PayloadAction<string>) => {
            state.movies = state.movies.filter(m => m.imdbID !== action.payload);
            localStorage.setItem("favorites", JSON.stringify(state.movies));
        },
    },
});

export const { addFavorite, removeFavorite } = favoritesSlice.actions;
export default favoritesSlice.reducer;
