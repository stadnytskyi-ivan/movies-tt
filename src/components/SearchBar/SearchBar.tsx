import type { GetMoviesParams, SearchBarProps, SearchFormData, } from '../../types/types';
import LoadingButton from '../ui/LoadingButton/LoadingButton';
import styles from './SearchBar.module.scss';
import z from 'zod';
import { zodResolver } from '@hookform/resolvers/zod';
import { useForm } from 'react-hook-form';
import { importMovies } from '../../api/api';
import { createSearchParams, useNavigate, useSearchParams } from 'react-router-dom';
import { useEffect, useRef } from 'react';
import toast from 'react-hot-toast';
import { Import, Plus, Search } from 'lucide-react';
import { RotateCcw } from 'lucide-react';
import { useSelector } from 'react-redux';
import type { RootState } from '../../store/store';

export const searchSchema = z.object({
    searchQuery: z.string().trim().min(2, 'Search query must be at least 2 characters'),
    searchType: z.enum(["title", "actor"]),
});

export const SearchBar = ({ loadMovies }: SearchBarProps) => {
    const {
        register,
        handleSubmit,
        reset,
        watch,
        formState: { errors },
    } = useForm<SearchFormData>({
        resolver: zodResolver(searchSchema),
        defaultValues: {
            searchQuery: "",
            searchType: "title",
        },
    });

    const navigate = useNavigate();
    const fileInputRef = useRef<HTMLInputElement | null>(null);
    const [searchParams] = useSearchParams();
    const isLoading = useSelector((state: RootState) => state.movies.isMoviesLoading);

    const searchType = watch("searchType");
    const searchQuery = watch("searchQuery");

    const onSubmit = () => {
        const params: GetMoviesParams = {
            sort: 'title',
            [searchType]: searchQuery
        }
        navigate({
            pathname: "/movies",
            search: params ? `?${createSearchParams(params)}` : "",
        });
    }

    const handleResetClick = () => {
        navigate({
            pathname: "/movies",
        })
    }

    const handleImportClick = () => {
        fileInputRef.current?.click();
    }

    const handleAddClick = () => {
        navigate({
            pathname: "/movies/add",
        });
    }

    const handleFileImport = async (event: React.ChangeEvent<HTMLInputElement>) => {
        const file = event.target.files?.[0];
        if (!file) {
            return;
        }

        try {
            const response = await importMovies(file);

            if (response.data.status === 1) {
                loadMovies();
                toast.success("Movies imported successfully");
            } else {
                toast.error("Import failed! Check your file");
            }
        } catch (error) {
            toast.error(`${error}`)
        } finally {
            event.target.value = "";
        }
    }

    useEffect(() => {
        const type = searchParams.get("actor") ? "actor" : "title";
        const query = searchParams.get(type) || "";

        reset({
            searchQuery: query,
            searchType: type,
        });
    }, [searchParams, reset]);

    return (
        <div className={styles.searchBar}>
            <input
                ref={fileInputRef}
                type="file"
                accept=".txt"
                className={styles.fileInput}
                onChange={handleFileImport}
            />
            <LoadingButton type="submit" onClick={handleImportClick}>
                <Import size={18} /> Import
            </LoadingButton>
            <LoadingButton type="submit" onClick={handleAddClick}>
                <Plus size={18} /> Add
            </LoadingButton>
            <form onSubmit={handleSubmit(onSubmit)} className={styles.searchForm}>
                <input
                    type="text"
                    placeholder={`Search by ${searchType}`}
                    className={styles.searchInput}
                    {...register("searchQuery")}
                />
                {errors.searchQuery && (
                    <span className={styles.error}>{errors.searchQuery.message}</span>
                )}
                <select className={styles.searchSelect} {...register("searchType")}>
                    <option value="title">Title</option>
                    <option value="actor">Actor</option>
                </select>
                <LoadingButton type="submit" disabled={isLoading}><Search size={18} /> Search</LoadingButton>
            </form>
            <LoadingButton onClick={handleResetClick}><RotateCcw size={18} /> Reset</LoadingButton>
        </div>
    )
}
