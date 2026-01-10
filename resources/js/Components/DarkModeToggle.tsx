import React from "react";
import { Moon, Sun } from "lucide-react";
import useDarkMode from "@/hooks/useDarkMode";

export default function DarkModeToggle() {
    const [isDark, setIsDark] = useDarkMode();

    return (
        <button
            onClick={() => setIsDark(!isDark)}
            aria-label="Toggle dark mode"
            className="inline-flex items-center rounded-md border border-transparent bg-white px-3 py-2 text-sm text-gray-500 hover:text-gray-700 dark:bg-gray-800 dark:text-gray-200"
        >
            {!isDark ? (
                <Sun className="w-5 h-5 text-yellow-500" />
            ) : (
                <Moon className="w-5 h-5 text-yellow-500 " />
            )}
        </button>
    );
}
