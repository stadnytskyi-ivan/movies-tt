
import { MovieForm } from "../components/forms/MovieForm";
import { Header } from "../components/Header";
import { GoBackButton } from "../components/ui/GoBackButton";
import styles from './pages.module.scss';

export const AddMoviePage = () => {
    return (
        <>
            <Header />
            <div className={styles.flexContainer}>
                <GoBackButton />
                <MovieForm />
            </div>
        </>
    )
}