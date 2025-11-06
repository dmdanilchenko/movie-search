import {BrowserRouter as Router, Routes, Route} from "react-router-dom";
import Navbar from "./components/Navbar";
import Home from "./pages/Home";
import {MovieDetails} from "./pages/MovieDetails";
import NotFound from "./pages/NotFound";
import Favorites from "./pages/Favorites";

export default function App() {
    return (
        <Router>
            <div className="min-h-screen bg-slate-100 text-gray-900 dark:bg-slate-900 dark:text-gray-100 transition-colors">
                <Navbar/>
                <main className="max-w-6xl mx-auto p-4">
                    <Routes>
                        <Route path="/" element={<Home/>}/>
                        <Route path="/movie/:id" element={<MovieDetails/>}/>
                        <Route path="/favorites" element={<Favorites/> }/>
                        <Route path="*" element={<NotFound/>}/>
                    </Routes>
                </main>
            </div>
        </Router>
    );
}
