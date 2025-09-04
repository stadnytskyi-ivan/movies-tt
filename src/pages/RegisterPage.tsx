import { RegisterForm } from "../components/forms/RegisterForm"
import styles from './pages.module.scss';

export const RegisterPage = () => {
    return (
        <div className={styles.formContainer}>
            <RegisterForm />
        </div>
    )
}
