import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import type { MovieWithActors } from "../../types/types";
import { deleteMovie, getMovieById } from "../../api/api";
import { Box } from "../../components/ui/Box";
import styles from './MovieInfo.module.scss'
import { GoBackButton } from "../../components/ui/GoBackButton";
import { Trash } from 'lucide-react';
import { Pencil } from 'lucide-react';
import { DeleteConfirmationModal } from "../ui/DeleteConfirmationModal";
import toast from "react-hot-toast";
import { Loader } from "../ui/Loader";
import { MovieForm } from "../forms/MovieForm";


export const MovieInfo = () => {
    const { id } = useParams();
    const navigate = useNavigate();

    const [movie, setMovie] = useState<MovieWithActors | null>(null);
    const [isConfirmationModalOpen, setIsConfirmationModalOpen] = useState(false);
    const [isLoading, setIsLoading] = useState(true);
    const [isEditMode, setIsEditMode] = useState(false);

    const handleMovieDelete = async () => {
        try {
            if (id) {
                const response = await deleteMovie(id);
                if (response.data.status === 1) {
                    toast.success("Movie was successfully deleted");
                    navigate(-1);
                } else {
                    toast.error("Failed to delete the movie");
                }
            }
        } catch (error) {
            toast.error(`${error}`);
        }
    }

    const getMovieInfo = async (id: string) => {
        try {
            setIsLoading(true);
            const response = await getMovieById(id);
            if (response.data.status === 1 && response.data.data) {
                setMovie(response.data.data);
            } else {
                navigate("/movies");
                toast.error("Failed to load movie info")
            }
        } catch (error) {
            toast.error(`${error}`);
        } finally {
            setIsLoading(false);
        }
    }

    const handleConfirmationModalOpen = () => {
        setIsConfirmationModalOpen(true);
    }

    const handleConfirmationModalClose = () => {
        setIsConfirmationModalOpen(false);
    }

    const goToEditMode = () => {
        setIsEditMode(true);
    }

    const handleCancelEditMode = () => {
        setIsEditMode(false);
    }

    const handleMovieUpdate = (movie: MovieWithActors) => {
        setMovie(movie);
    }

    useEffect(() => {
        if (!id) {
            return;
        }
        getMovieInfo(id);
    }, [id]);

    if (isLoading) {
        return (
            <Loader />
        )
    }

    if (isEditMode && movie) {
        return (
            <div className={styles.editFormContainer}>
                <MovieForm
                    movie={movie}
                    cancelEditMode={handleCancelEditMode}
                    onMovieUpdate={handleMovieUpdate}
                />
            </div>

        )
    }

    return (
        <div className={styles.movieInfoContainer}>
            <GoBackButton />
            <section>
                <Box className={styles.relativeBox}>
                    <h1>{movie?.title}</h1>
                    <p>Year: <strong>{movie?.year}</strong></p>
                    <p>Format: <strong>{movie?.format}</strong></p>
                    <div className={styles.buttonsContainer}>
                        <Pencil className={styles.editIcon} onClick={goToEditMode} />
                        <Trash className={styles.deleteIcon} onClick={handleConfirmationModalOpen} />
                    </div>
                </Box>
            </section>
            <section>
                <Box>
                    <h2>Actors:</h2>
                    {movie?.actors.map((actor) => (
                        <p key={actor.id}>{actor.name}</p>
                    ))}
                </Box>
            </section>

            {isConfirmationModalOpen && (
                <DeleteConfirmationModal
                    onClose={handleConfirmationModalClose}
                    onDelete={handleMovieDelete}
                />
            )}
        </div>
    )
}