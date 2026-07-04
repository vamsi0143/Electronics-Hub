import { FiMoon, FiSun } from "react-icons/fi";
import { useTheme } from "../context/ThemeContext";

function ThemeToggle() {
    const { darkMode, setDarkMode } = useTheme();

    return (
        <button
            onClick={() => setDarkMode(!darkMode)}
            className="text-xl"
        >
            {darkMode ? <FiSun /> : <FiMoon />}
        </button>
    );
}

export default ThemeToggle;