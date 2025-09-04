import { Link, useNavigate } from "react-router-dom";
import styles from './Header.module.scss';
import LoadingButton from "../ui/LoadingButton/LoadingButton";
import { LogOut } from 'lucide-react';

export const Header = () => {
    const navigate = useNavigate();

    const handleLogOut = () => {
        localStorage.removeItem('authToken');
        navigate('/login', { replace: true });
    }

    return (
        <header className={styles.header}>
            <div className={styles.headerContainer}>
                <Link to={'/movies'} className={styles.logo}>
                    MovieList
                </Link>
                <LoadingButton onClick={handleLogOut}>
                    <LogOut size={18} />LogOut
                </LoadingButton>
            </div>
        </header>
    )
}