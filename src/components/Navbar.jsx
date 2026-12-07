import React from 'react'

const Navbar = () => {
    return (
        <nav className="sticky top-0 z-50 border-b border-slate-200 bg-white/80 backdrop-blur-md">
            <div className="mx-auto flex max-w-6xl items-center justify-between px-6 py-4">
                {/* Brand / Logo */}
                <a href="#" className="text-xl font-bold tracking-tight text-slate-900">
                    Ali<span className="text-blue-600">.dev</span>
                </a>

                {/* Navigation Links */}
                <ul className="flex items-center gap-8 text-sm font-medium text-slate-600">
                    <li>
                        <a
                            href="#home"
                            className="text-blue-600 transition-colors hover:text-blue-600"
                        >
                            Home
                        </a>
                    </li>
                    <li>
                        <a
                            href="#about"
                            className="transition-colors hover:text-blue-600"
                        >
                            About
                        </a>
                    </li>
                    <li>
                        <a
                            href="#news"
                            className="transition-colors hover:text-blue-600"
                        >
                            News
                        </a>
                    </li>
                    <li>
                        <a
                            href="#contact"
                            className="transition-colors hover:text-blue-600"
                        >
                            Contact
                        </a>
                    </li>
                </ul>

                {/* Action Button */}
                <button>
                <a
                    href="#contact"
                    className="rounded-lg bg-blue-600 px-4 py-2 text-sm font-medium text-white shadow-sm transition hover:bg-blue-700"
                >
                    Hire Me
                </a></button>
            </div>
        </nav>

    )
}

export default Navbar