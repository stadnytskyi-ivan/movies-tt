import { useDispatch } from "react-redux";
import { Header } from "../components/Header"
import { MovieList } from "../components/MovieList"
import { SearchBar } from "../components/SearchBar/SearchBar";
import styles from './pages.module.scss';
import type { AppDispatch } from "../store/store";
import { setIsMoviesLoading, setMovies, setTotalMovies } from "../store/moviesSlice";
import type { GetMoviesParams } from "../types/types";
import { useSearchParams } from "react-router-dom";
import { getMovies } from "../api/api";
import toast from "react-hot-toast";

export const MoviesPage = () => {
    const dispatch = useDispatch<AppDispatch>();
    const [searchParams] = useSearchParams();

    const getMovieList = async () => {
        try {
            dispatch(setIsMoviesLoading(true));

            const params: GetMoviesParams = {
                sort: "title",
                limit: searchParams.get("limit") || "9",
                title: searchParams.get("title") || undefined,
                actor: searchParams.get("actor") || undefined,
            };

            const response = await getMovies(params);

            if (response.data.status === 1) {
                dispatch(setMovies(response.data.data));
                dispatch(setTotalMovies(response.data.meta.total));
            } else {
                toast.error("Search query is too short (min 2 characters)");
            }

        } catch (error) {
            toast.error(`${error}`);
        } finally {
            dispatch(setIsMoviesLoading(false));
        }
    }
    return (
        <div className={styles.moviesPage}>
            <Header />
            <SearchBar loadMovies={getMovieList} />
            <MovieList loadMovies={getMovieList} />
        </div>
    )
}