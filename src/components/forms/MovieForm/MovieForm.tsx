import { zodResolver } from "@hookform/resolvers/zod";
import { useFieldArray, useForm } from "react-hook-form";
import { z } from "zod";
import { Box } from "../../ui/Box";
import styles from '../forms.module.scss';
import LoadingButton from "../../ui/LoadingButton/LoadingButton";
import type { AddMovieFormData, MovieFormProps } from "../../../types/types";
import { addMovie, updateMovie } from "../../../api/api";
import toast from "react-hot-toast";
import { useNavigate } from "react-router-dom";
import { useState } from "react";
import clsx from "clsx";

export const movieSchema = z.object({
    title: z.string().trim().min(2, "Title must be at least 2 characters"),
    year: z
        .number("Year must be a number")
        .min(1888, "Year must be after 1888 (first movie)")
        .max(2021, "The backend is stuck in 2021:) No future years allowed!"),
    format: z.enum(["VHS", "DVD", "Blu-Ray"], {
        message: "Format is required",
    }),
    actors: z.array(
        z.object({
            name: z.string()
                .trim()
                .min(3, { message: "Actor name must be at least 3 characters" })
                .regex(/^(?!.*([ '\-.,])\1)[\p{L}\p{M}'\-., ]+\.?$/u, {
                    message: "Allowed letters, spaces, and - ' . , (no repeated symbols)",
                }),
        })
    ),
});

export type MovieFormValues = z.infer<typeof movieSchema>;

export const MovieForm = ({
    movie,
    cancelEditMode,
    onMovieUpdate
}: MovieFormProps) => {

    const formDefaultValues = {
        title: movie?.title || "",
        year: movie?.year || 2021,
        format: movie?.format || "DVD",
        actors: movie?.actors || [{ name: "" }],
    }

    const {
        register,
        control,
        handleSubmit,
        formState: { errors },
    } = useForm<MovieFormValues>({
        resolver: zodResolver(movieSchema),
        defaultValues: formDefaultValues,
    });

    const { fields, append, remove } = useFieldArray({
        control,
        name: "actors",
    });

    const navigate = useNavigate();

    const [isLoading, setIsLoading] = useState(false);

    const onSubmit = async (data: AddMovieFormData) => {
        try {
            setIsLoading(true);
            const payload = {
                ...data,
                actors: data.actors.map(actor => actor.name),
            };
            if (movie && cancelEditMode && onMovieUpdate) {
                const response = await updateMovie(payload, movie.id);
                if (response.data.status === 1 && response.data.data) {
                    toast.success("Movie was successfully updated");
                    cancelEditMode();
                    onMovieUpdate(response.data.data);
                } else {
                    toast.error("Failed to update the movie");
                }
            } else {
                const response = await addMovie(payload);
                if (response.data.status === 1) {
                    toast.success("Movie was successfully added");
                    navigate(-1);
                } else {
                    if (response.data.error && response.data.error.code === "MOVIE_EXISTS") {
                        toast.error("The movie with this title already exists");
                        return;
                    }
                    toast.error("Failed to add the movie");
                }
            }
        } catch (error) {
            toast.error(`${error}`);
        } finally {
            setIsLoading(false);
        }
    }

    return (
        <Box>
            <form onSubmit={handleSubmit(onSubmit)} className={styles.addMovieForm}>
                <div className={styles.labelContainer}>
                    <label>Title:</label>
                    <input {...register("title")} className={styles.input} />
                    {errors.title && <p className={clsx(styles.error, styles.movieFormError)}>{errors.title.message}</p>}
                </div>
                <div className={styles.labelContainer}>
                    <label>Year:</label>
                    <input
                        type="number"
                        {...register("year", { valueAsNumber: true })}
                        className={styles.input}
                    />
                    {errors.year && <p className={clsx(styles.error, styles.movieFormError)}>{errors.year.message}</p>}
                </div>
                <div className={styles.labelContainer}>
                    <label>Format:</label>
                    <select {...register("format")} className={styles.input}>
                        <option value="VHS">VHS</option>
                        <option value="DVD">DVD</option>
                        <option value="Blu-Ray">Blu-Ray</option>
                    </select>
                    {errors.format && <p className={clsx(styles.error, styles.movieFormError)}>{errors.format.message}</p>}
                </div>
                <div className={styles.actorsContainer}>
                    <label>Actors:</label>
                    {fields.map((field, index) => {
                        const isRemoveButton = fields.length > 1 || index > 0;
                        return (
                            <div key={field.id} className={styles.labelContainer}>
                                <input
                                    {...register(`actors.${index}.name`)}
                                    className={styles.input}
                                    placeholder={`Actor ${index + 1} name`}
                                />
                                {isRemoveButton && (
                                    <LoadingButton type="button" onClick={() => remove(index)}>
                                        Remove
                                    </LoadingButton>
                                )}
                                {errors.actors?.[index]?.name && (
                                    <p className={clsx(styles.error, styles.movieFormError)}>{errors.actors[index]?.name?.message}</p>
                                )}
                            </div>
                        )
                    })}
                    <LoadingButton
                        type="button"
                        onClick={() => append({ name: "" })}
                        className={styles.addButton}
                    >
                        Add
                    </LoadingButton>
                </div>
                {(movie && cancelEditMode) && (
                    <LoadingButton
                        onClick={cancelEditMode}
                    >
                        Cancel
                    </LoadingButton>
                )}
                <LoadingButton
                    type="submit"
                    isLoading={isLoading}
                >
                    {movie ? "Update Movie" : "Add Movie"}
                </LoadingButton>
            </form>
        </Box>
    )
}
