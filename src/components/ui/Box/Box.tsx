import clsx from "clsx";
import type { BoxProps } from "../../../types/types";
import styles from './Box.module.scss';

export const Box = ({
    children,
    className,
    isHoverable,
    ...props
}: BoxProps) => {
    return (
        <div
            className={clsx(
                styles.box,
                { [styles.hoverable]: isHoverable },
                className
            )}
            {...props}
        >
            {children}
        </div>
    )
}
