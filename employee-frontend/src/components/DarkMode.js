import React, { useEffect, useState } from "react";

function DarkMode() {

    const [darkMode, setDarkMode] = useState(
        localStorage.getItem("theme") === "dark"
    );

    useEffect(() => {

        if (darkMode) {

            document.body.classList.add("dark-mode");
            localStorage.setItem("theme", "dark");

        } else {

            document.body.classList.remove("dark-mode");
            localStorage.setItem("theme", "light");

        }

    }, [darkMode]);

    return (

        <button
            className="theme-btn"
            onClick={() => setDarkMode(!darkMode)}
        >
            {darkMode ? "☀ Light Mode" : "🌙 Dark Mode"}
        </button>

    );

}

export default DarkMode;