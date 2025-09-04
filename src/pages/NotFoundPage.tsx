import { Link } from "react-router-dom";
import styles from './pages.module.scss';

export const NotFoundPage = () => {
    return (
        <div className={styles.notFoundPage}>
            <h1>404</h1>
            <p >Page Not Found</p>
            <Link to="/">Go back home</Link>
        </div>
    );
}
