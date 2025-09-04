import { zodResolver } from '@hookform/resolvers/zod';
import { useForm } from 'react-hook-form';
import { z } from 'zod';
import type { LoginData } from '../../../types/types';
import { login } from '../../../api/api';
import styles from '../forms.module.scss';
import { useNavigate } from 'react-router-dom';
import { Link } from 'react-router-dom';
import { Box } from '../../ui/Box';
import LoadingButton from '../../ui/LoadingButton/LoadingButton';
import { useState } from 'react';
import toast from 'react-hot-toast';

const loginSchema = z.object({
    email: z.email('Invalid email'),
    password: z.string().min(8, 'Password must be at least 8 characters'),
});

export const LoginForm = () => {
    const { register, handleSubmit, formState: { errors } } = useForm<LoginData>({
        resolver: zodResolver(loginSchema),
    });
    const [isLoading, setIsLoading] = useState(false);
    const navigate = useNavigate();

    const onSubmit = async (data: LoginData) => {
        setIsLoading(true);

        try {
            const response = await login(data);
            if (response.data.status === 1 && response.data.token) {
                localStorage.setItem('authToken', response.data.token);
                navigate('/movies', { replace: true });
            }
            if (response.data.status === 0 && response.data.error) {
                toast.error('Login failed: \n Invalid email or password');
            }
        } catch (error) {
            toast.error(`Login failed: \n ${error}`);
        } finally {
            setIsLoading(false);
        }
    };

    return (
        <Box>
            <form onSubmit={handleSubmit(onSubmit)} className={styles.form}>
                <div className={styles.inputContainer}>
                    <input
                        {...register('email')}
                        placeholder="Email"
                        className={styles.input}
                    />
                    {errors.email && <span className={styles.error}>{errors.email.message}</span>}
                </div>

                <div className={styles.inputContainer}>
                    <input
                        {...register('password')}
                        type="password"
                        placeholder="Password"
                        className={styles.input}
                    />
                    {errors.password && <span className={styles.error}>{errors.password.message}</span>}
                </div>

                <LoadingButton type="submit" isLoading={isLoading}>
                    Login
                </LoadingButton>
                <Link to='/register'>Don't have an account? Register now!</Link>
            </form>
        </Box>
    );
}
