import React from 'react';
import { Link } from 'react-router-dom';

const Navbar = () => {
    return (
        <nav className="sticky top-0 z-50 border-b border-slate-200 bg-white/80 backdrop-blur-md">
            <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-4 px-6 py-4 md:flex-row md:gap-0">

                {/* Brand / Logo */}
                <Link to="/" className="text-xl font-bold tracking-tight text-slate-900">
                    Tech<span className="text-blue-600">Labs</span>
                </Link>

                {/* Navigation Links */}
                <ul className="flex items-center gap-8 text-sm font-medium text-slate-600">
                    <li>
                        <Link to="/" className="transition-colors hover:text-blue-600">
                            Home
                        </Link>
                    </li>
                    <li>
                        <a href="#about" className="transition-colors hover:text-blue-600">
                            About
                        </a>
                    </li>
                    <li>
                        <Link to="/dashboard" className="transition-colors hover:text-blue-600">
                            Dashboard
                        </Link>
                    </li>
                    <li>
                        <a href="#contact" className="transition-colors hover:text-blue-600">
                            Contact
                        </a>
                    </li>
                </ul>

                {/* Action Button */}
                <a
                    href="#contact"
                    className="rounded-lg bg-blue-600 px-4 py-2 text-sm font-medium text-white shadow-sm transition hover:bg-blue-700"
                >
                    Hire Me
                </a>
            </div>
        </nav>
    );
};

export default Navbar;