"use client"

import Link from "next/link"
import { usePathname } from "next/navigation"

const Navbar = () => {
    const pathname = usePathname()

    return (
        <div className="navbar">
            <div className="max-w-7xl mx-auto px-6 flex justify-between items-center h-16">
                <Link href="/">
                    <h1 className="font-bold text-xl">Zentaku</h1>
                </Link>
                <nav className="flex justify-between items-center gap-6">
                    <Link href="/anime" className={pathname === "/anime" ? "nav-link nav-link-active" : "nav-link"}>Anime</Link>
                    <Link href="/manga" className={pathname === "/manga" ? "nav-link nav-link-active" : "nav-link"}>Manga</Link>
                    <Link href="/movies" className={pathname === "/movies" ? "nav-link nav-link-active" : "nav-link"}>Movies</Link>
                </nav>
            </div>
        </div>
    )
}

export default Navbar