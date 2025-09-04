import { LoginForm } from "../components/forms/LoginForm.tsx/index.tsx"
import styles from './pages.module.scss';

export const LoginPage = () => {
    return (
        <div className={styles.formContainer}>
            <LoginForm />
        </div>
    )
}
