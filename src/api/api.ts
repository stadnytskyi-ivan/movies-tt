import axios from "axios";
import type {
    AddMovieData,
    addMovieResponse,
    getMovieByIdResponse,
    GetMoviesParams,
    GetMoviesResponse,
    importMovieResponse,
    LoginData,
    LoginResponse,
    RegisterData,
    RegisterResponse
} from "../types/types";

const api = axios.create({
    baseURL: import.meta.env.VITE_API_URL,
});

api.interceptors.request.use((config) => {
    const token = localStorage.getItem("authToken");
    if (token && config.url) {
        config.headers.Authorization = token;
    }
    return config;
});

export const registerUser = (registerData: RegisterData) =>
    api.post<RegisterResponse>("/users", registerData);

export const login = (loginData: LoginData) =>
    api.post<LoginResponse>("/sessions", loginData);

export const getMovies = (params?: GetMoviesParams) =>
    api.get<GetMoviesResponse>("/movies", { params });

export const getMovieById = (id: string) => {
    return api.get<getMovieByIdResponse>(`/movies/${id}`);
};

export const addMovie = (movie: AddMovieData) => {
    return api.post<addMovieResponse>("/movies", movie);
};

export const deleteMovie = (movieId: string) => {
    return api.delete<addMovieResponse>(`/movies/${movieId}`);
};

export const updateMovie = (movie: AddMovieData, movieId: number) => {
    return api.patch<addMovieResponse>(`/movies/${movieId}`, movie);
};

export const importMovies = (file: File) => {
    const formData = new FormData();
    formData.append("movies", file);

    return api.post<importMovieResponse>("/movies/import", formData);
}
