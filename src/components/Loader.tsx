import React from 'react';
import {useTheme} from "../context/ThemeContext.tsx";

const Loader: React.FC = () => {
    const {theme} = useTheme();
    const size = 40;
    const color = theme === "light" ? '#1f2937' : '#d1d5db';
    const thickness = 4;
    const text = 'Loading...';
    const inline = false;
    const ariaLabel = text ? `${text} loading` : 'Loading';

    return (
        <span
            role="status"
            aria-label={ariaLabel}
            className={`${inline ? 'inline-flex' : 'flex'} m-6 items-center gap-2 justify-center`}
        >
            <svg
                width={size}
                height={size}
                viewBox="0 0 50 50"
                aria-hidden="true"
                focusable="false"
            >
            <circle
                cx="25"
                cy="25"
                r={20}
                fill="none"
                stroke={color}
                strokeWidth={thickness}
                strokeLinecap="round"
                strokeDasharray="31.4 31.4"
                transform="rotate(-90 25 25)"
            >
            <animateTransform
                attributeName="transform"
                type="rotate"
                from="0 25 25"
                to="360 25 25"
                dur="0.9s"
                repeatCount="indefinite"
            />
            </circle>
            </svg>
            {text && <span className="font-medium text-gray-700 dark:text-gray-300">{text}</span>}
        </span>
    );
};

export default React.memo(Loader);