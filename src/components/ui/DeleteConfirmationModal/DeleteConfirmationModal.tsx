import type { DeleteConfirmationModalProps } from "../../../types/types";
import LoadingButton from "../LoadingButton/LoadingButton";
import styles from "./DeleteConfirmationModal.module.scss";

export const DeleteConfirmationModal = ({
    onDelete,
    onClose,
}: DeleteConfirmationModalProps) => {
    return (
        <div className={styles.overlay}>
            <div className={styles.modal}>
                <h3 className={styles.title}>Delete movie?</h3>
                <p className={styles.message}>
                    Are you sure you want to delete this movie? This action cannot be undone.
                </p>
                <div className={styles.buttons}>
                    <LoadingButton className={styles.cancel} onClick={onClose}>
                        Cancel
                    </LoadingButton>
                    <LoadingButton
                        className={styles.confirm}
                        onClick={onDelete}
                        variant="delete"
                    >
                        Delete
                    </LoadingButton>
                </div>
            </div>
        </div>
    );
};
