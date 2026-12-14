
// import { useState, useEffect, useCallback } from "react";
// import { NavLink, Link } from "react-router-dom";
// import { Sun, Moon } from "lucide-react";

// const THEME_STORAGE_KEY = "elevate_theme_v1";

// function getInitialDarkMode() {
//     try {
//         const saved = localStorage.getItem(THEME_STORAGE_KEY);
//         if (saved === "dark") return true;
//         if (saved === "light") return false;
//     } catch {
//         // Ignore storage errors
//     }

//     if (
//         typeof window !== "undefined" &&
//         window.matchMedia &&
//         window.matchMedia("(prefers-color-scheme: dark)").matches
//     ) {
//         return true;
//     }

//     return false;
// }

// export default function Navbar() {
//     const [isDark, setIsDark] = useState(getInitialDarkMode);

//     useEffect(() => {
//         const root = document.documentElement;
//         if (isDark) {
//             root.classList.add("dark");
//         } else {
//             root.classList.remove("dark");
//         }

//         try {
//             localStorage.setItem(THEME_STORAGE_KEY, isDark ? "dark" : "light");
//         } catch {
//             // Ignore storage quota errors
//         }
//     }, [isDark]);

//     const handleToggleTheme = useCallback(() => {
//         setIsDark((prev) => !prev);
//     }, []);

//     return (
//         <header className="relative z-10 border-b border-[#E5EBE7] bg-white transition-colors duration-200 dark:border-[#1B3B56] dark:bg-[#071624]">
//             <nav className="mx-auto flex min-h-[82px] w-[90%] items-center justify-between gap-6">

//                 <Link
//                     to="/"
//                     className="shrink-0 whitespace-nowrap  text-[29px] tracking-wide font-bold tracking-[-1.5px] text-[#102A43] transition-colors dark:text-[#F2F7FA] lg:text-[32px]"
//                 >
//                     elev<span className="text-[#176B5B] dark:text-emerald-400">ate.</span>
//                 </Link>

//                 <div className="flex items-center gap-5 md:gap-7">
//                     <ul className="flex items-center justify-around gap-5 md:gap-8">
//                         {[
//                             { name: "Home", path: "/" },
//                             { name: "Explore", path: "/explore" },
//                             { name: "My Learning", path: "/my-learning" },
//                             { name: "About", path: "/about" },
//                         ].map((item) => (
//                             <li key={item.path} className="whitespace-nowrap">
//                                 <NavLink
//                                     to={item.path}
//                                     className={({ isActive }) =>
//                                         `text-[13px] font-semibold transition-colors duration-200 md:text-sm lg:text-base ${
//                                             isActive
//                                                 ? "text-[#176B5B] dark:text-emerald-400"
//                                                 : "text-[#718096] hover:text-[#176B5B] dark:text-[#9CB3C9] dark:hover:text-emerald-400"
//                                         }`
//                                     }
//                                 >
//                                     {item.name}
//                                 </NavLink>
//                             </li>
//                         ))}
//                     </ul>

//                     <button
//                         type="button"
//                         onClick={handleToggleTheme}
//                         aria-label={isDark ? "Switch to light mode" : "Switch to dark mode"}
//                         aria-pressed={isDark}
//                         title={isDark ? "Switch to light mode" : "Switch to dark mode"}
//                         className="inline-flex h-9 w-9 shrink-0 cursor-pointer items-center justify-center rounded-[8px] border border-[#E5EBE7] bg-[#F7FAF8] text-[#102A43] transition-colors duration-200 hover:border-[#176B5B] hover:text-[#176B5B] dark:border-[#1B3B56] dark:bg-[#102B42] dark:text-amber-300 dark:hover:border-emerald-400/60"
//                     >
//                         {isDark ? <Sun size={18} /> : <Moon size={18} />}
//                     </button>
//                 </div>

//             </nav>
//         </header>
//     );
// }

import { useState, useEffect, useCallback } from "react";
import { NavLink, Link } from "react-router-dom";
import { Sun, Moon, Menu, X } from "lucide-react";

const THEME_STORAGE_KEY = "elevate_theme_v1";

const NAV_ITEMS = [
    { name: "Home", path: "/" },
    { name: "Explore", path: "/explore" },
    { name: "My Learning", path: "/my-learning" },
    { name: "About", path: "/about" },
];

function getInitialDarkMode() {
    try {
        const saved = localStorage.getItem(THEME_STORAGE_KEY);
        if (saved === "dark") return true;
        if (saved === "light") return false;
    } catch {
        // Ignore storage errors
    }

    if (
        typeof window !== "undefined" &&
        window.matchMedia &&
        window.matchMedia("(prefers-color-scheme: dark)").matches
    ) {
        return true;
    }

    return false;
}

export default function Navbar() {
    const [isDark, setIsDark] = useState(getInitialDarkMode);
    const [isMenuOpen, setIsMenuOpen] = useState(false);

    useEffect(() => {
        const root = document.documentElement;
        if (isDark) {
            root.classList.add("dark");
        } else {
            root.classList.remove("dark");
        }

        try {
            localStorage.setItem(THEME_STORAGE_KEY, isDark ? "dark" : "light");
        } catch {
            // Ignore storage quota errors
        }
    }, [isDark]);

    const handleToggleTheme = useCallback(() => {
        setIsDark((prev) => !prev);
    }, []);

    const handleToggleMenu = useCallback(() => {
        setIsMenuOpen((prev) => !prev);
    }, []);

    const closeMenu = useCallback(() => {
        setIsMenuOpen(false);
    }, []);

    return (
        <header className="relative z-20 border-b border-[#E5EBE7] bg-white transition-colors duration-200 dark:border-[#1B3B56] dark:bg-[#071624]">
            <nav className="mx-auto flex min-h-[82px] w-[90%] items-center justify-between gap-6">
                <Link
                    to="/"
                    onClick={closeMenu}
                    className="shrink-0 whitespace-nowrap text-[29px] font-bold tracking-[-1.5px] text-[#102A43] transition-colors dark:text-[#F2F7FA] lg:text-[32px]"
                >
                    elev<span className="text-[#176B5B] dark:text-emerald-400">ate.</span>
                </Link>

                <div className="flex items-center gap-3 md:gap-7">
                    {/* Desktop Links */}
                    <ul className="hidden items-center justify-around gap-5 md:flex md:gap-8">
                        {NAV_ITEMS.map((item) => (
                            <li key={item.path} className="whitespace-nowrap">
                                <NavLink
                                    to={item.path}
                                    className={({ isActive }) =>
                                        `text-[13px] font-semibold transition-colors duration-200 md:text-sm lg:text-base ${
                                            isActive
                                                ? "text-[#176B5B] dark:text-emerald-400"
                                                : "text-[#718096] hover:text-[#176B5B] dark:text-[#9CB3C9] dark:hover:text-emerald-400"
                                        }`
                                    }
                                >
                                    {item.name}
                                </NavLink>
                            </li>
                        ))}
                    </ul>

                    {/* Theme Toggle Button */}
                    <button
                        type="button"
                        onClick={handleToggleTheme}
                        aria-label={isDark ? "Switch to light mode" : "Switch to dark mode"}
                        aria-pressed={isDark}
                        title={isDark ? "Switch to light mode" : "Switch to dark mode"}
                        className="inline-flex h-9 w-9 shrink-0 cursor-pointer items-center justify-center rounded-[8px] border border-[#E5EBE7] bg-[#F7FAF8] text-[#102A43] transition-colors duration-200 hover:border-[#176B5B] hover:text-[#176B5B] dark:border-[#1B3B56] dark:bg-[#102B42] dark:text-amber-300 dark:hover:border-emerald-400/60"
                    >
                        {isDark ? <Sun size={18} /> : <Moon size={18} />}
                    </button>

                    {/* Mobile Hamburger Button */}
                    <button
                        type="button"
                        onClick={handleToggleMenu}
                        aria-label={isMenuOpen ? "Close navigation menu" : "Open navigation menu"}
                        aria-expanded={isMenuOpen}
                        className="inline-flex h-9 w-9 shrink-0 cursor-pointer items-center justify-center rounded-[8px] border border-[#E5EBE7] bg-[#F7FAF8] text-[#102A43] transition-colors duration-200 hover:border-[#176B5B] hover:text-[#176B5B] dark:border-[#1B3B56] dark:bg-[#102B42] dark:text-[#F2F7FA] dark:hover:border-emerald-400/60 md:hidden"
                    >
                        {isMenuOpen ? <X size={20} /> : <Menu size={20} />}
                    </button>
                </div>
            </nav>

            {/* Mobile Dropdown Menu */}
            {isMenuOpen && (
                <div className="border-t border-[#E5EBE7] bg-white px-[5%] py-4 shadow-md transition-colors duration-200 dark:border-[#1B3B56] dark:bg-[#071624] md:hidden">
                    <ul className="flex flex-col gap-3">
                        {NAV_ITEMS.map((item) => (
                            <li key={item.path}>
                                <NavLink
                                    to={item.path}
                                    onClick={closeMenu}
                                    className={({ isActive }) =>
                                        `block rounded-md px-3 py-2 text-base font-semibold transition-colors duration-200 ${
                                            isActive
                                                ? "bg-[#F7FAF8] text-[#176B5B] dark:bg-[#102B42] dark:text-emerald-400"
                                                : "text-[#718096] hover:bg-[#F7FAF8] hover:text-[#176B5B] dark:text-[#9CB3C9] dark:hover:bg-[#102B42] dark:hover:text-emerald-400"
                                        }`
                                    }
                                >
                                    {item.name}
                                </NavLink>
                            </li>
                        ))}
                    </ul>
                </div>
            )}
        </header>
    );
}
