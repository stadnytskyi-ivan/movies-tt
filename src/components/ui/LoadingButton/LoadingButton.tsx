import clsx from "clsx";
import styles from "./LoadingButton.module.scss";
import type { LoadingButtonProps } from "../../../types/types";

export default function LoadingButton({
    isLoading,
    children,
    variant = "primary",
    className,
    disabled,
    ...props
}: LoadingButtonProps) {
    return (
        <button
            className={clsx(styles.button, styles[variant], className)}
            disabled={isLoading || disabled}
            {...props}
        >
            {isLoading ? <span className={styles.spinner}></span> : children}
        </button>
    );
}
