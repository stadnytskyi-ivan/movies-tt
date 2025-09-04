import { ChevronLeft } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import styles from './GoBackButton.module.scss'

export const GoBackButton = () => {
    const navigate = useNavigate();

    const handleGoBack = () => {
        navigate(-1);
    }
    return (
        <button className={styles.backButton} onClick={handleGoBack}>
            <ChevronLeft /> Go Back
        </button>
    )
}
