import { FiMoon, FiSun } from "react-icons/fi";
import { useTheme } from "../context/ThemeContext";

function ThemeToggle() {
    const { darkMode, setDarkMode } = useTheme();

    return (
        <button
            onClick={() => setDarkMode(!darkMode)}
            className="p-2 rounded-full bg-gray-100 dark:bg-slate-700 text-gray-700 dark:text-yellow-300 hover:scale-110 transition"
        >
            {darkMode ? <FiSun size={22} /> : <FiMoon size={22} />}
        </button>
    );
}

export default ThemeToggle;