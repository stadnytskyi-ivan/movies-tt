import { Loader as Spinner } from "lucide-react";
import styles from "./Loader.module.scss";

export const Loader = () => {
    return (
        <div className={styles.spinner}>
            <Spinner className={styles.icon} />
        </div>
    );
};
