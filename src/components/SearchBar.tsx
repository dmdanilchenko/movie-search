import type {FormEvent} from "react";

interface SearchBarProps {
    value: string;
    onChange: (value: string) => void;
    onSubmit: () => void;
}

export default function SearchBar({value, onChange, onSubmit}: SearchBarProps) {
    function handleSubmit(e: FormEvent) {
        e.preventDefault();
        onSubmit();
    }

    return (
        <form onSubmit={handleSubmit} className="flex gap-2 mb-4 justify-center max-w-md mx-auto">
            <input
                type="text"
                value={value}
                onChange={(e) => onChange(e.target.value)}
                placeholder="Search movies..."
                className="border p-2 w-full rounded-md focus:outline-none dark:bg-slate-800 dark:border-slate-600 dark:text-white"
            />
            <button
                type="submit"
                className="bg-blue-600 text-white px-4 py-2 rounded-md hover:bg-blue-700"
            >
                Search
            </button>
        </form>
    );
}