import { createSlice, type PayloadAction } from "@reduxjs/toolkit";
import type { Movie } from "../types/types";

type MoviesState = {
    movies: Movie[];
    isMoviesLoading: boolean;
    totalMovies: number;
};

const initialState: MoviesState = {
    movies: [],
    isMoviesLoading: false,
    totalMovies: 0,
};

const moviesSlice = createSlice({
    name: "movies",
    initialState,
    reducers: {
        setMovies: (state, action: PayloadAction<Movie[]>) => {
            state.movies = action.payload;
        },
        addMovie: (state, action: PayloadAction<Movie>) => {
            state.movies.push(action.payload);
        },
        removeMovie: (state, action: PayloadAction<number>) => {
            state.movies = state.movies.filter((m) => m.id !== action.payload);
        },
        clearMovies: (state) => {
            state.movies = [];
        },
        setIsMoviesLoading: (state, action: PayloadAction<boolean>) => {
            state.isMoviesLoading = action.payload;
        },
        setTotalMovies: (state, action: PayloadAction<number>) => {
            state.totalMovies = action.payload;
        },
    },
});

export const {
    setMovies,
    addMovie,
    removeMovie,
    clearMovies,
    setIsMoviesLoading,
    setTotalMovies
} = moviesSlice.actions;

export default moviesSlice.reducer;
