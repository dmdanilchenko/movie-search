import {Link} from "react-router-dom";
import {useTheme} from "../context/ThemeContext";
import {SunIcon, MoonIcon, Heart, Film} from "lucide-react";

export default function Navbar() {
    const {theme, toggleTheme} = useTheme();
    return (
        <nav className="bg-slate-900 text-white py-4">
            <div className="max-w-6xl mx-auto flex justify-between items-center px-4">
                <Link to="/" className="text-2xl font-bold text-blue-400">
                    <Film size={20} className="inline-block ml-1 mb-1"/> MovieFinder
                </Link>
                <div className={"flex items-center gap-4"}>
                    <Link
                        to="/"
                        className="text-slate-200 hover:underline"
                    >
                        <span className="hidden sm:inline">Home</span>
                        <Film size={20} className="inline-block ml-1 mb-1"/>
                    </Link>
                    <Link
                        to="/favorites"
                        className="text-slate-200 hover:underline"
                    >
                        <span className="hidden sm:inline">Favorites</span>
                        <Heart size={20} className="inline-block ml-1 mb-1"/>
                    </Link>
                    <button
                        onClick={toggleTheme}
                        className="p-2 rounded-full bg-slate-300 dark:bg-slate-700 text-slate-700 dark:text-slate-200 hover:scale-105 transition"
                    >
                        {theme === "light" ? <MoonIcon size={20}/> : <SunIcon size={20}/>}
                    </button>
                </div>
            </div>
        </nav>
    );
}
