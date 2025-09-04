import { useEffect } from "react";
import { MovieCard } from "../MovieCard";
import styles from './MovieList.module.scss';
import { Link, useSearchParams } from "react-router-dom";
import { useSelector } from "react-redux";
import type { RootState } from "../../store/store";
import { Loader } from "../ui/Loader";
import LoadingButton from "../ui/LoadingButton/LoadingButton";
import type { MovieListProps } from "../../types/types";

export const MovieList = ({ loadMovies }: MovieListProps) => {
    const movies = useSelector((state: RootState) => state.movies.movies);
    const isLoading = useSelector((state: RootState) => state.movies.isMoviesLoading);
    const totalMovies = useSelector((state: RootState) => state.movies.totalMovies);
    const [searchParams, setSearchParams] = useSearchParams();

    const showLoadButton = totalMovies > movies.length;

    const handleLoadMoreClick = async () => {
        const limit = Number(searchParams.get("limit") || 9);
        const newLimit = limit + 9;

        searchParams.set("limit", newLimit.toString());
        setSearchParams(searchParams);
    }

    useEffect(() => {
        loadMovies();
    }, [searchParams])

    if (isLoading && movies.length === 0) {
        return (
            <Loader />
        )
    }

    return (
        movies.length === 0
            ? (<p>No movies found</p>)
            : (
                <>
                    <div className={styles.movieList}>
                        {movies.map((movie) => (
                            <Link to={`${movie.id}`} className={styles.movieLink}>
                                <MovieCard key={movie.id} movie={movie} />
                            </Link>
                        ))}
                    </div>
                    {showLoadButton && (
                        <LoadingButton
                            className={styles.loadButton}
                            onClick={handleLoadMoreClick}
                            isLoading={isLoading}
                        >
                            Load More
                        </LoadingButton>
                    )}
                </>
            )
    )
}
