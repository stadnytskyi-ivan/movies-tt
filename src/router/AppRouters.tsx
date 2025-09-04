import { Navigate, Route, Routes } from 'react-router-dom'
import { LoginPage } from '../pages/LoginPage'
import { RegisterPage } from '../pages/RegisterPage'
import { ProtectedRoute } from './ProtectedRoute'
import { NotFoundPage } from '../pages/NotFoundPage'
import { GuestRoute } from './GuestRoute'
import { AddMoviePage } from '../pages/AddMoviePage'
import { MovieInfoPage } from '../pages/MovieInfoPage'
import { MoviesPage } from '../pages/MoviesPage'

export const AppRouters = () => (
    <>
        <Routes>
            <Route
                path="/login"
                element={
                    <GuestRoute>
                        <LoginPage />
                    </GuestRoute>
                }
            />
            <Route
                path="/register"
                element={
                    <GuestRoute>
                        <RegisterPage />
                    </GuestRoute>
                } />
            <Route
                path="/movies"
                element={
                    <ProtectedRoute>
                        <MoviesPage />
                    </ProtectedRoute>
                }
            />
            <Route
                path="movies/:id"
                element={
                    <ProtectedRoute>
                        <MovieInfoPage />
                    </ProtectedRoute>
                }
            />
            <Route
                path="movies/add"
                element={
                    <ProtectedRoute>
                        <AddMoviePage />
                    </ProtectedRoute>
                }
            />
            <Route
                path="/"
                element={
                    localStorage.getItem("authToken") ? (
                        <Navigate to="/movies" replace />
                    ) : (
                        <Navigate to="/login" replace />
                    )
                }
            />
            <Route path="*" element={<NotFoundPage />} />
        </Routes>
    </>
)
