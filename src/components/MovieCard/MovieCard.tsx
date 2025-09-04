import type { MovieCardProps } from "../../types/types"
import { Box } from "../ui/Box"
import styles from './Movie.module.scss';

export const MovieCard = ({ movie }: MovieCardProps) => {
    return (
        <Box isHoverable className={styles.movieCard}>
            <p><strong>Title: </strong> {movie.title}</p>
            <div className={styles.movieInfo}>
                <p><strong>Year: </strong>{movie.year}</p>
                <p><strong>Format: </strong>{movie.format}</p>
            </div>
        </Box>
    )
}