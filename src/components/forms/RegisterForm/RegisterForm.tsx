import { zodResolver } from '@hookform/resolvers/zod';
import { useForm } from 'react-hook-form';
import { z } from 'zod';
import type { RegisterData } from '../../../types/types';
import { registerUser } from '../../../api/api';
import styles from '../forms.module.scss';
import { useNavigate } from 'react-router-dom';
import { Link } from 'react-router-dom';
import { Box } from '../../ui/Box';
import LoadingButton from '../../ui/LoadingButton/LoadingButton';
import { useState } from 'react';
import toast from 'react-hot-toast';

const registerSchema = z.object({
    email: z.email('Invalid email'),
    name: z.string().min(3, 'Name must be at least 3 characters'),
    password: z.string().min(8, 'Password must be at least 8 characters'),
    confirmPassword: z.string(),
}).refine((data) => data.password === data.confirmPassword, {
    message: "Passwords don't match",
    path: ['confirmPassword'],
});

export const RegisterForm = () => {
    const { register, handleSubmit, formState: { errors } } = useForm<RegisterData>({
        resolver: zodResolver(registerSchema),
    });
    const [isLoading, setIsLoading] = useState(false);
    const navigate = useNavigate();

    const onSubmit = async (data: RegisterData) => {
        setIsLoading(true);

        try {
            const response = await registerUser(data);
            if (response.data.status === 1 && response.data.token) {
                localStorage.setItem('authToken', response.data.token);
                navigate('/movies', { replace: true });
            }
            if (response.data.status === 0 && response.data.error) {
                toast.error('Registration failed: \n User with this email already exists');
            }
        } catch (error) {
            toast.error(`Registration failed: \n ${error}`);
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
                        {...register('name')}
                        placeholder="Name"
                        className={styles.input}
                    />
                    {errors.name && <span className={styles.error}>{errors.name.message}</span>}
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

                <div className={styles.inputContainer}>
                    <input
                        {...register('confirmPassword')}
                        type="password"
                        placeholder="Confirm Password"
                        className={styles.input}
                    />
                    {errors.confirmPassword && <span className={styles.error}>{errors.confirmPassword.message}</span>}
                </div>

                <LoadingButton type="submit" isLoading={isLoading}>
                    Register
                </LoadingButton>

                <Link to="/login">Already have an account? Login here!</Link>
            </form>
        </Box>
    );
}
