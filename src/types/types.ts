import type { ButtonHTMLAttributes, HTMLAttributes, JSX, ReactNode } from "react";

export type RegisterData = {
    email: string,
    name: string,
    password: string,
    confirmPassword: string,
}

export type LoginData = {
    email: string,
    password: string,
}

export type ProtectedRouteProps = {
    children: JSX.Element;
}

export type GuestRouteProps = {
    children: JSX.Element;
}

export type BoxProps = {
    children: ReactNode,
    className?: string,
    isHoverable?: boolean,
} & HTMLAttributes<HTMLDivElement>

export type LoadingButtonProps = ButtonHTMLAttributes<HTMLButtonElement> & {
    isLoading?: boolean;
    children: ReactNode;
    variant?: "primary" | "delete";
};

export type LoginError = {
    fields: {
        email: string,
        password: string,
    },
    code: string
}

export type LoginResponse = {
    status: number;
    token?: string;
    error?: LoginError;
}

export type RegisterError = {
    fields: {
        email: string,
    },
    code: string
}

export type RegisterResponse = {
    status: number;
    token?: string;
    error?: RegisterError;
}

export type UserMenuProps = {
    onClose: () => void;
}

export type Format = "VHS" | "DVD" | "Blu-Ray";

export type Movie = {
    id: number,
    title: string,
    year: number,
    format: Format,
    createdAt: string,
    updatedAt: string,
}

export type GetMoviesParams = {
    actor?: string;
    title?: string;
    search?: string;
    sort?: "id" | "title" | "year";
    order?: "ASC" | "DESC";
    limit?: string;
    offset?: string;
}

export type GetMoviesResponse = {
    data: Movie[],
    meta: {
        total: number
    },
    status: number
}

export type MovieCardProps = {
    movie: Movie,
}

export type Actor = {
    id: number,
    name: string,
    createdAt: string,
    updatedAt: string,
}

export type MovieWithActors = Movie & {
    actors: Actor[];
};

export type getMovieByIdResponse = {
    status: number,
    error?: {
        fields: {
            id: number,
        },
        code: string,
    }
    data?: MovieWithActors,
}

export type SearchType = 'title' | 'actor';

export type SearchFormData = {
    searchQuery: string;
    searchType: SearchType;
}

export type AddMovieData = {
    title: string,
    year: number,
    format: Format,
    actors: string[],
}

export type ActorName = {
    name: string,
}

export type AddMovieFormData = {
    title: string,
    year: number,
    format: Format,
    actors: ActorName[],
}

export type addMovieResponse = {
    data?: MovieWithActors,
    error?: {
        fields: {
            title?: string,
            token?: string,
        },
        code: string,
    }
    status: number
}

export type deleteMovieResponse = {
    data?: MovieWithActors[],
    error?: {
        fields: {
            id?: number,
        },
        code: string,
    }
    status: number
}

export type DeleteConfirmationModalProps = {
    onDelete: () => void;
    onClose: () => void;
};

export type importMovieResponse = {
    data?: Movie[],
    meta?: {
        imported: number
        total: number
    },
    error?: {

    }
    status: number
}

export type MovieListProps = {
    loadMovies: () => void;
}

export type SearchBarProps = {
    loadMovies: () => void;
}

export type MovieFormProps = {
    movie?: MovieWithActors,
    cancelEditMode?: () => void;
    onMovieUpdate?: (movie: MovieWithActors) => void;
}